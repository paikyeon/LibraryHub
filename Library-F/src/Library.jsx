import { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom";
import './App.css'

function Library() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);
  const [sortType, setSortType] = useState("id");
  const [currentPage, setCurrentPage] = useState(1);
const booksPerPage = 9;


const username = localStorage.getItem("username");
const isLogin = username !== null;
const navigate = useNavigate();

const handleEnterSearch = (e) => {
  if (e.key === "Enter") {
    searchBooks();
  }
};

const handleEnterSave = (e) => {
  if (e.key === "Enter") {
    isEditing ? updateBook() : addBook();
  }
};
const logout = () => {

    localStorage.removeItem("username");
    localStorage.removeItem("role");

    navigate("/", { replace: true });
    window.location.reload();
};

      useEffect(() => {
        fetchBooks();
    }, []);
    const fetchBooks = () => {
    fetch("http://localhost:8081/books")
        .then(res => res.json())
        .then(data => {
    setBooks(data);
    setCurrentPage(1);
})
        .catch(err => console.error(err));
};
  const searchBooks = () => {
  if (search.trim() === "") {
    fetchBooks();
    return;
  } fetch(`http://localhost:8081/books/search?title=${search}`)
    .then((res) => res.json())
    .then((data) => {
    setBooks(data);
    setCurrentPage(1);
})
    .catch((err) => console.error(err));
};
  const sortedBooks = [...books].sort((a, b) => {
    if (sortType === "title") {
        return a.title.localeCompare(b.title);
    }
    if (sortType === "author") {
        return a.author.localeCompare(b.author);
    }
    return a.id - b.id;
});
const indexOfLastBook = currentPage * booksPerPage;
const indexOfFirstBook = indexOfLastBook - booksPerPage;

const currentBooks = sortedBooks.slice(
  indexOfFirstBook,
  indexOfLastBook
);

const totalPages = Math.ceil(sortedBooks.length / booksPerPage);
  const deleteBook = (id) => {
    fetch(`http://localhost:8081/books/${id}`, {
      method: "DELETE",
    })
      .then(() => fetchBooks())
      .catch((err) => console.error(err));
};
  const borrowBook = (id) => {
  fetch(`http://localhost:8081/books/${id}/borrow`, {
    method: "PUT",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify({
        username: localStorage.getItem("username"),
    }),
})
    .then(() => fetchBooks())
    .catch((err) => console.error(err));
};

const returnBook = (id) => {
  fetch(`http://localhost:8081/books/${id}/return`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: localStorage.getItem("username"),
    }),
  })
    .then(async (res) => {
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message);
      }

      fetchBooks();
    })
    .catch((err) => {
      alert(err.message);
    });
};
  const addBook = () => {
  fetch("http://localhost:8081/books", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title,
      author,
    }),
  })
    .then((res) => res.json())
    .then(() => {
      fetchBooks();
      setTitle("");
      setAuthor("");
    })
    .catch((err) => console.error(err));
};
  const editBook = (book) => {
    setTitle(book.title);
    setAuthor(book.author);

    setEditingId(book.id);
    setIsEditing(true);

    setSelectedBook(book);
};
  const updateBook = () => {
  fetch(`http://localhost:8081/books/${editingId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title,
      author,
    }),
  })
.then(() => {
    fetchBooks();

    setSelectedBook({
        id: editingId,
        title,
        author,
        borrowed: selectedBook.borrowed
    });

    setTitle("");
    setAuthor("");
    setEditingId(null);
    setIsEditing(false);
})
    .catch((err) => console.error(err));
};
  const totalBooks = books.length;

  const availableBooks = books.filter(
    (book) => !book.borrowed
  ).length;

  const borrowedBooks = books.filter(
    (book) => book.borrowed
  ).length;
    return (
<div className="container">
  <header className="header">
    <div className="logo">
      📚 LibraryHub
    </div>

    <nav className="nav-menu">

        <button>Home</button>
        <button>도서목록</button>
        <button>대출현황</button>

        {isLogin ? (
            <>
                <span>{username}님</span>

                <button onClick={logout}>
                    로그아웃
                </button>
            </>
        ) : (
            <button onClick={() => navigate("/")}>
                로그인
            </button>
        )}

    </nav>
  </header>
  <div className="dashboard">

  <div className="dashboard-card">
    <h3>📚 총 도서</h3>
    <p>{totalBooks}권</p>
  </div>

  <div className="dashboard-card">
    <h3>📗 대출 가능</h3>
    <p>{availableBooks}권</p>
  </div>

  <div className="dashboard-card">
    <h3>📕 대출 중</h3>
    <p>{borrowedBooks}권</p>
  </div>
</div>
<div className="bookboard">

  <div className="search-card">
    <h2>🔍 도서 검색</h2>

    <input
      type="text"
      placeholder="책 제목 검색"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
    <select
      value={sortType}
      onChange={(e) => setSortType(e.target.value)}
    >
    <option value="id">등록순</option>
    <option value="title">제목순</option>
    <option value="author">저자순</option>
    </select>

  <button className="search-btn" onClick={searchBooks}>
    검색
  </button>

  <button className="all-btn" onClick={fetchBooks}>
    전체보기
  </button>
</div>
<div className="input-card">

  <h2>📖 도서 등록</h2>
    <input
        type="text"
        placeholder="제목"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
    />
    <input
        type="text"
        placeholder="저자"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
    />
    <button
        className={isEditing ? "edit-btn" : "borrow-btn"}
        onClick={isEditing ? updateBook : addBook}
    >
       {isEditing ? "수정 완료" : "등록"}
    </button>
</div>
</div>
<div className="content-layout">

    <div className="left-panel">

        <h2>도서 목록</h2>

        <div className="book-list">
            {currentBooks.map((book) => (
    <div
      className="book-card"
      key={book.id}
      onClick={() => setSelectedBook(book)}
    >

<h3>{book.title}</h3>
<p>저자 : {book.author}</p>
<p className="book-status">
  상태 : {book.borrowed ? "📕 대출 중" : "📗 대출 가능"}
</p>
<div className="button-group">

  {book.borrowed ? (
    <button
      className="return-btn"
      onClick={(e) => {
        e.stopPropagation();
        returnBook(book.id);
      }}
    >
      반납
    </button>
  ) : (
    <button
      className="borrow-btn"
      onClick={(e) => {
        e.stopPropagation();
        borrowBook(book.id);
      }}
    >
      대출
    </button>
  )}

  <button
    className="edit-btn"
    onClick={(e) => {
      e.stopPropagation();
      editBook(book);
    }}
  >
    수정
  </button>

  <button
    className="delete-btn"
    onClick={(e) => {
      e.stopPropagation();
      deleteBook(book.id);
    }}
  >
    삭제
  </button>
</div>

</div>
        ))}
        <div className="pagination">

  <button
    onClick={() => setCurrentPage(currentPage - 1)}
    disabled={currentPage === 1}
  >
    ◀ 이전
  </button>

  {Array.from({ length: totalPages }, (_, i) => (
    <button
      key={i + 1}
      className={currentPage === i + 1 ? "active-page" : ""}
      onClick={() => setCurrentPage(i + 1)}
    >
      {i + 1}
    </button>
  ))}

  <button
    onClick={() => setCurrentPage(currentPage + 1)}
    disabled={currentPage === totalPages}
  >
    다음 ▶
  </button>

</div>
      </div>
      </div>
          <div className="right-panel">
<div className="detail-card">

  {selectedBook ? (
    <>
      <h2>📖 도서 상세정보</h2>

      <p><strong>제목</strong> : {selectedBook.title}</p>
      <p><strong>저자</strong> : {selectedBook.author}</p>
      <p>
        <strong>상태</strong> :
        {selectedBook.borrowed ? " 📕 대출 중" : " 📗 대출 가능"}
      </p>
      <p><strong>ID</strong> : {selectedBook.id}</p>
    </>
  ) : (
    <>
      <h2>📖 도서 상세정보</h2>
      <p>왼쪽에서 도서를 선택해주세요.</p>
    </>
  )}
    </div>
    </div>
    </div>
    </div>
  );
}


export default Library;
