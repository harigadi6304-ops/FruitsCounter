import React, { useState } from "react";

interface FruitsData {
  mango: number;
  banana: number;
}
const FruitsContainer: React.FC = () => {
  const [fruits, setFruits] = useState<FruitsData>({
    mango: 0,
    banana: 0,
  });

  const handleIncreaseMango = () => {
    setFruits((prev: FruitsData) => ({
      ...prev,
      mango: prev?.mango + 1,
    }));
  };

  const handleIncreaseBanana = () => {
    setFruits((prev: FruitsData) => ({
      ...prev,
      banana: prev?.banana + 1,
    }));
  };

  return (
    <div className="flex flex-col justify-center items-center p-20 box-border rounded-xl bg-[#ffd569]">
      <div className="flex flex-col justify-center items-center p-20 box-border rounded-xl bg-white gap-4">
        <h1 className="font-semibold text-4xl text-[#000000] mb-10 font-[roboto]">
          Bob ate <span className="text-[#ffd569]">{fruits?.mango}</span>{" "}
          mangoes <span className="text-[#ffd569]">{fruits?.banana}</span>{" "}
          bananas
        </h1>
        <div className="flex flex-row justify-between items-center gap-15">
          <div className="flex flex-col justify-center items-center gap-6">
            <img
              src="https://assets.ccbp.in/frontend/react-js/mango-img.png"
              alt="mango"
              className="h-80 w-80"
            />
            <button
              className="bg-[#007bff] text-white text-md py-1 px-3 rounded-sm box-border cursor-pointer font-[roboto]"
              onClick={handleIncreaseMango}
            >
              {" "}
              Eat Mango
            </button>
          </div>
          <div className="flex flex-col justify-center items-center gap-6">
            <img
              src="https://assets.ccbp.in/frontend/react-js/banana-img.png"
              alt="banana"
              className="h-80 w-80"
            />
            <button
              className="bg-[#007bff] text-white text-md py-1 px-3 rounded-sm cursor-pointer box-border font-[roboto]"
              onClick={handleIncreaseBanana}
            >
              Eat Banana
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FruitsContainer;
