"use client";

import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-client";
import { useState } from "react";

/** Data */
type Tab = { icon: string; label: string };
const allIngredients: Tab[] = [
  { icon: "🍅", label: "Tomato" },
  { icon: "🥬", label: "Lettuce" },
  { icon: "🧀", label: "Cheese" },
  { icon: "🥕", label: "Carrot" },
  { icon: "🍌", label: "Banana" },
  { icon: "🫐", label: "Blueberries" },
  { icon: "🥂", label: "Champers?" },
];

const [tomato, lettuce, cheese] = allIngredients;
const tabs: Tab[] = [tomato, lettuce, cheese];

export default function SharedLayoutAnimation() {
  const [selectedTab, setSelectedTab] = useState<Tab>(tabs[0]);

  return (
    <div
      className="
        mx-auto w-full h-[60vh] 
        rounded-[10px] bg-white overflow-hidden shadow-xl
        flex flex-col
      "
    >
      {/* Nav */}
      <nav
        className="
          bg-[#fdfdfd] px-[5px] pt-[5px] pb-0
          rounded-[10px] rounded-b-none border-b border-[#eeeeee] h-11
        "
      >
        <ul className="list-none p-0 m-0 font-medium text-[14px] flex w-full">
          {tabs.map((item) => {
            const isActive = item === selectedTab;
            return (
              <motion.li
                key={item.label}
                initial={false}
                animate={{
                  backgroundColor: isActive ? "#eee" : "#eee0",
                }}
                onClick={() => setSelectedTab(item)}
                className="
                  list-none rounded-[5px] rounded-b-none
                  w-full py-[10px] px-[15px] relative bg-white cursor-pointer h-6
                  flex justify-between items-center flex-1 min-w-0 select-none
                  text-[#0f1115]
                "
              >
                <span className="truncate">{`${item.icon} ${item.label}`}</span>

                {isActive ? (
                  <motion.div
                    layoutId="underline"
                    id="underline"
                    className="
                      absolute -bottom-[2px] left-0 right-0 h-[2px]
                      bg-indigo-500
                    "
                  />
                ) : null}
              </motion.li>
            );
          })}
        </ul>
      </nav>

      {/* Icon area */}
      <main className="flex justify-center items-center flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTab ? selectedTab.label : "empty"}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="text-[128px]"
          >
            {selectedTab ? selectedTab.icon : "😋"}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
