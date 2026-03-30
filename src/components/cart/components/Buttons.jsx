import { FaLightbulb } from "react-icons/fa";

const Buttons = () => {
  return (
    <div className="w-full flex justify-evenly items-center">
      <button className="btn bg-black hover:bg-black">
        <FaLightbulb className="text-2xl text-white" />
      </button>

      <button className="btn btn-warning text-white">Empty</button>

      <button className="btn hover:text-white">Reset</button>
    </div>
  );
};

export default Buttons;
