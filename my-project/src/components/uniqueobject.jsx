import React, { useState } from 'react';

export function Uniqueobject() {
  const [current, setCurrent] = useState({});

  const objects = [
    { id: 1, name: 'jewelry1', desc: "Artificial jewelry is lightweight, cost-friendly, and gold-like beautiful jewelry." },
    { id: 2, name: 'jewelry2', desc: "Artificial jewelry is lightweight, cost-friendly, and gold-like beautiful jewelry." },
    { id: 3, name: 'jewelry3', desc: "Artificial jewelry is lightweight, cost-friendly, and gold-like beautiful jewelry." },
    { id: 4, name: 'jewelry4', desc: "Artificial jewelry is lightweight, cost-friendly, and gold-like beautiful jewelry." },
    { id: 5, name: 'jewelry5', desc: "Artificial jewelry is lightweight, cost-friendly, and gold-like beautiful jewelry." },
    { id: 6, name: 'jewelry6', desc: "Artificial jewelry is lightweight, cost-friendly, and gold-like beautiful jewelry." },
    { id: 7, name: 'jewelry7', desc: "Artificial jewelry is lightweight, cost-friendly, and gold-like beautiful jewelry." },
    { id: 8, name: 'jewelry8', desc: "Artificial jewelry is lightweight, cost-friendly, and gold-like beautiful jewelry." },
  ];

const setState = (id) => {
  setCurrent(currentState => 
    currentState[id] ? {[id]: false} : { [id]: true }
  );
};


  return (
    <>
      {objects.map((object) => (
        <div
          key={object.id}
          className="flex flex-col w-full p-5 border border-gray-300 cursor-pointer"
          onClick={() => setState(object.id)}
        >
          <h1 className="mt-2 font-bold">{object.name}</h1>
          <div className={`overflow-hidden bg-black text-white transition-all duration-500 ease-in-out rounded-md ${
              current[object.id] === true ? 'max-h-40 opacity-100 scale-y-100 p-5' : 'max-h-0 opacity-0 scale-y-95 p-0'
              }`}>
          <p>{object.desc}</p> 
</div>

        </div>
      ))}
    </>
  );
}

