import StarIcon from "@mui/icons-material/Star";
import BookmarkIcon from "@mui/icons-material/Bookmark";

function App() {
  return (
    <div className="flex justify-center items-center h-full bg-slate-200">
      <div className="flex flex-col p-8 rounded-4xl w-84 bg-linear-to-b from-cyan-10/10 via-cyan-200/20 to-cyan-400/20 ring-3 ring-blue-50 shadow-[inset_4px_-8px_20px_rgba(255,255,255,255.2)] ">
        <div className="upload-icon h-8 w-8 ml-auto">
          <img src="../public/126477.png" alt="" />
        </div>
        <div className="user-info ">
          <img
            src="public/photo_2026-07-06_14-30-16.jpg"
            height={75}
            width={75}
            className="rounded-full"
            alt=""
          />
          <span className="text-xl font-bold mt-2">Kareem Odeh</span>
          <br></br>
          <span className="font-medium text-gray-400 mt-2 ">
            Full stack developer
          </span>
          <div className="flex gap-2 mt-2">
            <span className="px-4 py-1 rounded-full  bg-slate-50/50">
              React
            </span>
            <span className="px-4 py-1 rounded-full  bg-slate-50/50">
              Express
            </span>
          </div>
        </div>
        <div className="statistics flex justify-between mt-8">
          <div className="flex flex-col justify-center">
            <div className="flex justify-between items-center gap-2">
              <span>
                <StarIcon></StarIcon>
              </span>
              <span>4.6</span>
            </div>

            <span className="m-auto font-medium text-gray-400">Rating</span>
          </div>
          <div className="earnings flex flex-col">
            <span className="m-auto">$10K+</span>
            <span className="font-medium text-gray-400">Earning</span>
          </div>
          <div className="rate flex flex-col">
            <span className="m-auto">$60/hr</span>
            <span className="font-medium text-gray-400">Rate</span>
          </div>
        </div>
        <div className="actions mt-6 flex justify-between items-center">
          <button className="font-medium bg-white/40 text-lg px-12 py-4 border-2 border-t-mist-50 border-r-transparent border-b-mist-50 border-l-transparent rounded-full">
            Contact me
          </button>
          <div className="h-16 w-16  rounded-full bg-white flex justify-center items-center">
            <BookmarkIcon fontSize="large" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
