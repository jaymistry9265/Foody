// sendEmail.js (inside src/utils)
const nodemailer = require("nodemailer");

const sendCheckoutEmail = async (userEmail, cartItems, totalPrice) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: ADMIN_EMAIL,
        pass: 'kqeu rflf cenm xdhe' // Use an app password for better security
    },
  });

  const mailOptions = {
    from: 'jaymistry938@gmail.com',
    to: userEmail,
    subject: "Order Confirmation",
    text: `
      Thank you for your order!
      Here are the details:

      Items: 
      ${cartItems.map(item => `${item.name} - ₹ ${item.price} x ${item.quantity}`).join("\n")}

      Subtotal: ₹ ${totalPrice}
    `,
  };

  return transporter.sendMail(mailOptions);
};

module.exports = sendCheckoutEmail;
