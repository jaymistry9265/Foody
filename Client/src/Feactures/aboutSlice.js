import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  info: {
    intro: "Taste Haven is more than food—it's a culinary journey.",
    mission: "To serve love through authentic, fresh, and soulful meals.",
    cuisines: ["North Indian", "Italian", "Chinese", "Mexican", "Thai"],
    signatureDishes: [
      { name: "Butter Chicken", image: "/images/butter_chicken.jpg" },
      { name: "Tandoori Platter", image: "/images/tandoori.jpg" },
      { name: "Veg Sushi", image: "/images/sushi.jpg" }
    ],
    ambience: {
      description: "Elegant interiors, dim lighting, live music, and private booths create a premium dining experience.",
      images: ["/images/interior1.jpg", "/images/interior2.jpg"]
    },
    hygiene: "Daily sanitization, temperature checks, and chef hygiene protocol followed strictly.",
    delivery: "Fast delivery within 30 mins. Takeaway available with 10% discount.",
    chefs: [
      { name: "Chef Aryan", role: "Head Chef", image: "/images/chef1.jpg" },
      { name: "Chef Priya", role: "Dessert Specialist", image: "/images/chef2.jpg" }
    ],
    team: [
      { name: "Ankit", role: "Founder & CEO" },
      { name: "Sonal", role: "Customer Success Lead" }
    ],
    testimonials: [
      { name: "Ravi", feedback: "Best food I've ever had, hands down!", image: "/images/user1.jpg" },
      { name: "Megha", feedback: "Ambience and food are both top-notch.", image: "/images/user2.jpg" }
    ],
    gallery: ["/images/food1.jpg", "/images/food2.jpg", "/images/ambience1.jpg"],
    location: {
      address: "123 Food Street, New Delhi, India",
      mapEmbed: `<iframe src="https://maps.google.com/maps?q=new%20delhi&t=&z=13&ie=UTF8&iwloc=&output=embed" width="100%" height="300" style="border:0;" allowFullScreen loading="lazy"></iframe>`,
    },
    stats: {
      mealsServed: 120000,
      cities: 12,
      customers: 45000
    }
  }
};

const aboutSlice = createSlice({
  name: 'about',
  initialState,
  reducers: {}
});

export default aboutSlice.reducer;
