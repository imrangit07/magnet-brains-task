

const Pagination = ({ page, totalPages, setPage }) => {
  return (
    <div className="pagination-container">
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        className="pagination-btn pagination-prev"
      >
        Prev
      </button>
      <span className="pagination-info">
        Page {page} of {totalPages}
      </span>
      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
        className="pagination-btn pagination-next"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;