const Navbar = () => {
  return (
    <div className="navbar bg-transparent shadow-sm fixed top-0 z-30 ">
      <div className="flex-1">
        <a className=" text-error  text-xl font-bold">
          Danseur Chorégraphe - Dev Web/Mobile
        </a>
      </div>
      <div className="flex-none">
        <button className="btn btn-primary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            className="text-primary-content"
          >
            <path
              fill="currentColor"
              d="M18 18v2H6v-2zm3-7v2H3v-2zm-3-7v2H6V4z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
