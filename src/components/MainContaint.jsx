const MainContaint = (props) => {
  return (
    <div className="px-4 py-3">
      <div className="d-flex flex-wrap justify-content-center gap-3">
        {props.Data.map((e, i) => {
          return (
            <div key={i} className="d-flex">
              <div
                className="card bg-dark text-white border-0 overflow-hidden"
                style={{ width: "220px" }}
              >
                <div style={{ height: "200px" }} className="overflow-hidden">
                  <img
                    src={e.download_url}
                    alt="image"
                    className=" vw-100 h-100 object-fit-cover"
                  />
                </div>

                <div className="card-body p-2">
                  <h6 className="text-center m-0">{e.author}</h6>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="d-flex justify-content-center gap-3 mt-4">
        <button
          disabled={props.Page === 1}
          onClick={() => props.Page > 1 && props.setPage(props.Page - 1)}
          className="btn btn-warning fw-bold px-4"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-move-left-icon lucide-move-left"
          >
            <path d="M6 8L2 12L6 16" />
            <path d="M2 12H22" />
          </svg>{" "}
          Prev
        </button>

        <button
          onClick={() => props.setPage(props.Page + 1)}
          className="btn btn-warning fw-bold px-4"
        >
          Next{" "}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-move-right-icon lucide-move-right"
          >
            <path d="M18 8L22 12L18 16" />
            <path d="M2 12H22" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MainContaint;
