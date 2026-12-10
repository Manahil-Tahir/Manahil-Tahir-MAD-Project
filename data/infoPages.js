// Honest project information. Nothing here claims real accounts, bank verification or live delivery.
export const infoPages = {
  about: {
    title: 'About Us',
    sections: [
      { heading: 'Craftora', body: 'Craftora is a stationery and DIY craft shopping app. Shop It. Create It. Love It.' },
      { heading: 'A student project', body: 'Craftora was built as a university semester project with React Native and Expo. The products, prices and stock are sample data.' },
      { heading: 'What you can do', body: 'Browse stationery, follow DIY tutorials, use Shop This Craft to add all the materials to your cart, buy craft kits, and place orders from the checkout screen.' },
    ],
  },
  help: {
    title: 'Help & Support',
    sections: [
      { heading: 'How do I shop for a craft?', body: 'Open Create, choose a tutorial, then tap Shop This Craft. Select the materials you need and tap Add Selected to Cart.' },
      { heading: 'How do discounts work?', body: 'The student code STUDENT15 gives 15% off. Buying 5 or more items gives 5% off. Only the larger discount applies.' },
      { heading: 'Where are my orders?', body: 'Open the menu and choose My Orders. Your order history is saved on this phone.' },
      { heading: 'Live support', body: 'A live customer support phone line or email service has not been configured yet.' },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    sections: [
      { heading: 'What is saved', body: 'Your cart, wishlist, name, phone number, address, city and order history are saved on this phone using local storage.' },
      { heading: 'What is not collected', body: 'Craftora has no accounts and no server. It does not send your details anywhere, and it never asks for card numbers or any payment credentials.' },
      { heading: 'Photos', body: 'Product photos are loaded from Unsplash over the internet. Images are loaded from their original image providers.' },
      { heading: 'Deleting your data', body: 'Clearing the app data in your phone settings removes everything Craftora saved.' },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    sections: [
      { heading: 'Project limitations', body: 'Craftora is a university project. Orders are stored locally on this device. Live fulfilment, courier tracking and server-side order management are not connected.' },
      { heading: 'Sample data', body: 'Products, prices, stock levels, discounts and order statuses are sample data for learning purposes.' },
      { heading: 'Bank transfer', body: 'Bank transfer requests store the sender name, bank and transaction reference on this device. A bank transfer is not verified automatically. Configure the official store account and connect a payment gateway before accepting real payments.' },
    ],
  },
};

export function getInfoPage(topic) {
  return infoPages[topic] || null;
}
