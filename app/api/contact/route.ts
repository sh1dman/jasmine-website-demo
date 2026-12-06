import { NextResponse } from 'next/server';

// On the live site this sends the message to the team's inbox. In this copy
// nothing is sent: the message is printed in the terminal where `npm run dev`
// is running, so you can check what the form submitted.
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const {
            source,
            name,
            organization,
            position,
            email,
            subject,
            phone,
            message,
            selectedOffer,
            selectedAddons,
            estimatedTotal,
            requirements,
        } = body;

        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Name, email, and message are required' },
                { status: 400 }
            );
        }

        if (source === 'jasmine-crew-booking') {
            console.log('\n[Jasmine Crew Booking] New booking inquiry:');
            console.table({
                offerId: selectedOffer?.id ?? 'custom',
                offerTitle: selectedOffer?.title ?? 'Custom / Not selected',
                offerPrice: selectedOffer?.price ? `$${selectedOffer.price}` : '-',
                addons: Array.isArray(selectedAddons) && selectedAddons.length > 0
                    ? selectedAddons.map((a: { title: string; price: number }) => `${a.title} (+$${a.price})`).join(', ')
                    : 'None',
                estimatedTotal: estimatedTotal ? `$${estimatedTotal}` : '-',
                eventType: requirements?.eventLabel ?? position,
                eventDate: requirements?.eventDate ?? '',
                phone: requirements?.phone ?? phone,
                note: requirements?.note ?? '',
            });
            if (selectedOffer?.features) {
                console.log('[Jasmine Crew Booking] Selected offer features:', selectedOffer.features);
            }
        } else {
            console.log('\n[contact form] New message (not sent anywhere in this copy):');
            console.table({ name, organization, position, email, subject, phone, message });
        }

        return NextResponse.json({ message: 'Message sent successfully' }, { status: 200 });
    } catch (error) {
        console.error('Error handling contact form:', error);
        return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
    }
}
