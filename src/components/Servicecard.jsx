import React, { useRef, useState } from "react";
import { motion } from "motion/react";
const Servicecard = ({ service, index }) => {
  const [pos, setpos] = useState({ x: 0, y: 0 });
  const [vis, setvis] = useState(false);
  const divref = useRef(null);
  const handle = (e) => {
    const bounds = divref.current.getBoundingClientRect();
    setpos({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.3 }}
      viewport={{ once: true }}
      className="relative overflow-hidden 
    max-w-lg m-22 sm:m-4 rounded-xl border border-gray-200 dark:border-gray-700
    shadow-2xl shadow-gray-100 dark:shadow-white/10"
      onMouseEnter={() => setvis(true)}
      onMouseLeave={() => setvis(false)}
      ref={divref}
      onMouseMove={handle}
    >
      <div
        className={`pointer-events-none blur-2xl rounded-full bg-gradient-to-r
        from-blue-500 via-indigo-500 to-purple-500 w-[300px] h-[300px] absolute z-0
        transition-opacity duration-500 mix-blend-lighten ${
          vis ? "opacity-70" : "opacity-0"
        }`}
        style={{ top: pos.y - 150, left: pos.x - 150 }}
      />
      <div
        className="flex items-center gap-10 p-8 hover:p-7.5
        hover:m-0.5 transition-all rounded-[10px] bg-white dark:bg-gray-900 z-10 relative"
      >
        <div className="bg-gray-100 dark:bg-gray-700 rounded-full">
          <img
            src={service.icon}
            alt=""
            className="max-w-24 bg-white dark:bg-gray-900 rounded-full m-2"
          />
        </div>
        <div className="flex-1">
          <h3 className="font-bold">{service.title}</h3>
          <p index={index} className="text-sm pt-2 pb-2">
            {service.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default Servicecard;
