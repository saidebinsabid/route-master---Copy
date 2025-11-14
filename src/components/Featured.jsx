import React from 'react';
// Import all images
import figer1 from "../assets/Figure-1.png";
import figer2 from "../assets/Figure-2.png";
import figer3 from "../assets/Figure-3.png";
import figer4 from "../assets/Figure-4.png";
import figer5 from "../assets/Figure-5.png";
import figer6 from "../assets/Figure-6.png";
import figer7 from "../assets/Figure-7.png";
import figer8 from "../assets/Figure-8.png";
import figer9 from "../assets/Figure-9.png";
import figer10 from "../assets/Figure-10.png";
const Featured = () => {
   const images = [figer1, figer2, figer3, figer4, figer5, figer6, figer7, figer8, figer9, figer10];

  // Define unique background colors for each card
  const colors = [
    "#F2FCE4",
    "#FFFCEB",
    "#ECFFEC",
    "#FEEFEA",
    "#FFF3EB",
    "#FFF3FF",
    "#F2FCE4",
    "#FEEFEA",
    "#F2FCE4",
    "#FEEFEA",
  ];
 // Product names
  const names = [
    "Cake & Milk",
    "Oganic Kiwi",
    "Peach",
    "Read Apple",
    "Snacks",
    "Vegetables",
    "Strawberry",
    "Black plum",
    "Custard apple",
    "Coffe & Tea",
  ];

  // Available stock numbers
  const stocks = [6, 10, 11, 6, 10, 10, 10, 10, 11, 8];
  return (
    <div className="md:w-10/12 mx-auto p-6 grid grid-cols-2 md:grid-cols-6 lg:grid-cols-10 gap-3">
      {images.map((img, index) => (
        <div
          key={index}
          className="rounded-2xl px-2 py-6 shadow-md text-center text-gray-500"
          style={{ backgroundColor: colors[index] }}
        >
          <img src={img} alt={`figure ${index + 1}`} className="mx-auto object-contain" />

          <h3 className="text-sm font-semibold  drop-shadow-md">
            {names[index]}
          </h3>
          <p className="text-xs">
            {stocks[index]}Items
          </p>
        </div>
      ))}
    </div>
  );
};

export default Featured;