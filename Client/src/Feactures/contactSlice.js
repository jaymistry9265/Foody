// redux/slices/contactSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  details: {
    address: "123 Food Street, New Delhi, India",
    phone: "+91 98765 43210",
    email: "support@tastehaven.com",
    hours: "Mon - Sun: 10 AM to 11 PM",
    mapEmbed: `<iframe src="https://maps.google.com/maps?q=new%20delhi&t=&z=13&ie=UTF8&iwloc=&output=embed" width="100%" height="300" style="border:0;" allowFullScreen loading="lazy"></iframe>`,
    socials: {
      facebook: "https://facebook.com/tastehaven",
      instagram: "https://instagram.com/tastehaven",
      twitter: "https://twitter.com/tastehaven"
    }
  }
};

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {}
});

export default contactSlice.reducer;
