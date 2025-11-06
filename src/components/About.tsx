import React, { forwardRef } from "react";

const About = forwardRef((_, ref) => {
  return (
    <section className="w-full h-full">
      <img
        ref={ref}
        src="images/pexels-anastasiya-gepp-654466-1462637.jpg"
        alt="About section"
        className="w-full h-full object-cover transition-transform duration-75 ease-out"
      />
    </section>
  );
});

export default About;
