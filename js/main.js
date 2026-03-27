// Minimal JavaScript for potential future interactivity

PosReadMore_p = false
const PosReadMore_btn = document.getElementById("pointOfSale_ReadMore")
PosReadMore_btn.addEventListener("click", LoadProject1())

function LoadProject1()
{
    const paragraph = document.getElementById("pointOfSaleDescription");

    if (PosReadMore_p) {
        paragraph.innerHTML = `
        A desktop-based Point of Sale (POS) system developed using C# and Windows Forms. <br>

        Key Features: <br>
        • Sales processing and receipt handling <br>
        • Inventory/stock tracking <br>
        • Basic customer management <br>
        • Data recording and reporting <br>

        This project was created as part of my academic training and demonstrates my ability 
        to design practical systems that solve real business problems. <br>
        `;

        PosReadMore_p = false;
    } else {
        paragraph.innerHTML = `A desktop-based Point of Sale (POS) system developed using C# and Windows Forms. 
                The application is designed to help small and medium businesses manage sales, 
                track inventory, and maintain accurate transaction records.`;
        PosReadMore_p = true;
    }
    
}
