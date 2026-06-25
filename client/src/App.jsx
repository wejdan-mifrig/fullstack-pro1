import React from "react";
import { Routes, Route } from "react-router-dom";

import Hero from "./Pages/Hero/Hero.jsx";
import Contact from "./Pages/Sidpages/Contact.jsx";
import About from "./Pages/Sidpages/About.jsx";
import Customerre from "./Pages/Sidpages/Customerre.jsx";
import Event from "./Pages/Sidpages/Eventde.jsx";
import Shope from "./Pages/Sidpages/Shope.jsx";

import Wedding from "./Pages/Eventdepages/Wedding.jsx";
import Birthday from "./Pages/Eventdepages/Birthday.jsx";
import Graduation from "./Pages/Eventdepages/Graduation.jsx";
import Newborn from "./Pages/Eventdepages/Newborn.jsx";

import Register from "./Components/Auth/Register.jsx";
import Login from "./Components/Auth/Login.jsx";

import { Toaster } from "react-hot-toast";


import User from "./Pages/User/User.jsx";
import Admin from "./Pages/Admin/Admin.jsx";

function App() {
  return (
    <>
      {/* Toast */}
      <Toaster position="top-center" />

      <Routes>
        {/* MAIN */}
        <Route path="/" element={<Hero />} />

        {/* PAGES */}
        <Route path="/event-decoration" element={<Event />} />
        <Route path="/book-event" element={<Event />} />
        <Route path="/shop" element={<Shope />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/reviews" element={<Customerre />} />

        {/* EVENT TYPES */}
        <Route path="/events/wedding" element={<Wedding />} />
        <Route path="/events/birthday" element={<Birthday />} />
        <Route path="/events/graduation" element={<Graduation />} />
        <Route path="/events/newborn" element={<Newborn />} />

        {/* AUTH */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

{/*user and admin pages*/}
        <Route path="/user" element={<User />} />
        <Route path="/admin" element={<Admin />} />

      </Routes>
    </>
  );
}

export default App;