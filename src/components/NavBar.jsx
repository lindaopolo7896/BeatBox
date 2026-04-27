import { NavLink } from "react-router-dom";
import { GoHome } from "react-icons/go";
import { MdOutlineAudiotrack } from "react-icons/md";
import { BiAlbum } from "react-icons/bi";
import { FiUsers } from "react-icons/fi";
import { PiMusicNotesPlusBold } from "react-icons/pi";

function NavBar() {
  return (
    <div className="fixed bg-[#141B2D] h-screen w-full max-w-[120px] md:max-w-[105px] md:px-2 px-4 py-4 flex flex-col items-center gap-15 md:left-4 md:top-5 md:h-[690px] rounded-4xl ">
      <h1 className="text-lg font-bold text-[#3A86FF]">BEAT BOX</h1>

      {/* NavLinks  */}
      <div className="flex flex-col items-center gap-3">
        <div className="flex flex-col items-center gap-1">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `p-3  rounded-xl transition-all duration-300 ease-in-out cursor-pointer ${isActive ? "bg-[#3A86FF]" : "hover:bg-[#3A86FF] "}`
            }
          >
            <GoHome className="text-3xl text-white " />
          </NavLink>

          <div className="text-sm text-[#F1F5F9] font-semibold  py-0.5 px-1 rounded-md">
            Home
          </div>
        </div>

        <div className="flex flex-col items-center gap-1">
          <NavLink
            to="/tracks"
            className={({ isActive }) =>
              `p-3  rounded-xl transition-all duration-300 ease-in-out cursor-pointer ${isActive ? "bg-[#3A86FF]" : "hover:bg-[#3A86FF] "}`
            }
          >
            <MdOutlineAudiotrack className="text-3xl text-white" />
          </NavLink>

          <div className="text-sm text-[#F1F5F9] font-semibold  py-0.5 px-1 rounded-md">
            Tracks
          </div>
        </div>

        <div className="flex flex-col items-center gap-1">
          <NavLink
            to="/albums"
            className={({ isActive }) =>
              `p-3  rounded-xl transition-all duration-300 ease-in-out cursor-pointer ${isActive ? "bg-[#3A86FF]" : "hover:bg-[#3A86FF] "}`
            }
          >
            <BiAlbum className="text-3xl text-white" />
          </NavLink>

          <div className="text-sm text-[#F1F5F9] font-semibold  py-0.5 px-1 rounded-md">
            Albums
          </div>
        </div>

        <div className="flex flex-col items-center gap-1">
          <NavLink
            to="/artists"
            className={({ isActive }) =>
              `p-3  rounded-xl transition-all duration-300 ease-in-out cursor-pointer ${isActive ? "bg-[#3A86FF]" : "hover:bg-[#3A86FF] "}`
            }
          >
            <FiUsers className="text-3xl text-white" />
          </NavLink>

          <div className="text-sm text-[#F1F5F9] font-semibold  py-0.5 px-1 rounded-md">
            Artists
          </div>
        </div>

        <div className="flex flex-col items-center gap-1">
          <NavLink
            to="/genres"
            className={({ isActive }) =>
              `p-3  rounded-xl transition-all duration-300 ease-in-out cursor-pointer ${isActive ? "bg-[#3A86FF]" : "hover:bg-[#3A86FF] "}`
            }
          >
            <PiMusicNotesPlusBold className="text-3xl text-white" />
          </NavLink>

          <div className="text-sm text-[#F1F5F9] font-semibold  py-0.5 px-1 rounded-md">
            Genre
          </div>
        </div>
      </div>
    </div>
  );
}

export default NavBar;
