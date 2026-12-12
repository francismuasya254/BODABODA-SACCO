# Safari Boda SACCO

A responsive boda boda ride-booking dashboard concept for a local SACCO. Passengers can choose a pickup and destination, view an estimated distance-based fare, submit a demo ride request, browse ride history and sample riders, and review payment options.

> **Prototype notice:** This is a front-end demo. It does not dispatch real riders, provide live maps or GPS tracking, send messages, or process payments. Rider profiles, ride history, locations, and fares are sample data.

## Features

- Responsive dashboard layout for desktop and mobile
- Sample Nairobi pickup and drop-off locations
- Estimated route distance and fare calculation
- Standard boda and parcel delivery fare estimates
- Demo ride request and ride-history updates
- Sample rider directory and payment/fare information
- Clear demo messaging for unconfigured contact and payment features

## Run locally

No package installation or build step is required.

1. Download or clone this repository.
2. Open `app/index.html` in a browser.

You can also open the project folder in Visual Studio Code and use a local static-server extension if preferred.

## Project structure

```text
.
├── README.md
└── app/
    ├── index.html
    ├── script.js
    └── style.css
```

## Fare estimate

The demo calculates an approximate distance from the sample location coordinates and applies a simple fare formula:

- Standard ride: KES 80 base fare + KES 45 per estimated kilometre
- Parcel delivery: KES 100 base fare + KES 55 per estimated kilometre
- Minimum fare: KES 150

These are illustrative values for the prototype, not official SACCO pricing. Road routes, traffic, waiting time, and actual fares are not obtained from a live mapping service. Agree on the final fare with the rider before travelling.

## Before using this for real bookings

Real service requires a backend and operational setup, including:

- SACCO-approved rider registration, verification, and availability
- A booking API and rider-dispatch workflow
- A routing/maps provider for road distance and trip updates
- Verified SACCO support and rider phone/WhatsApp contacts
- A secure payment provider integration and payment confirmation
- Authentication, data protection, and production hosting

Do not use the sample rider contact or payment information for real transactions.

## Technologies

- HTML
- CSS
- Vanilla JavaScript
