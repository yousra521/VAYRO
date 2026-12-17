# AutoPay — Car Installment Calculator

## Files
- `index.html`: Home page
- `Calculator.html`: Calculator form and results
- `about.html`: About page
- `css/style.css`: Shared pink-and-navy styling
- `js/calculator.js`: Calculator logic

## Run
Open the folder in VS Code and launch `index.html` with Live Server.
Bootstrap is loaded from jsDelivr CDN, so an internet connection is needed for Bootstrap styling and the responsive navbar.

## Calculation method
The calculator uses a simple annual flat-interest estimate:
- Financed amount = car price - down payment
- Total interest = financed amount × (annual rate / 100) × years
- Monthly installment = (financed amount + total interest) / (years × 12)
- Total repayment including down payment = down payment + financed amount + interest

The default annual interest rate is 10%, editable in the calculator. This is a planning estimate, not a lender quote.
