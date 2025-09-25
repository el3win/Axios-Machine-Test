import axios from "axios";
import React, { useEffect, useState } from "react";
import SearchBar from "./Components/SearchBar";
import Loader from "./Components/Loader";
import UserTable from "./Components/UserTable";
import Pagination from "./Components/Pagination";

const App = () => {
  const [data, setData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const userPerPage = 5;

  useEffect(() => {
    setLoading(true);
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setData(res.data);
        setFilterData(res.data);
        setError(null);
      })
      .catch(() => {
        setError("Failed to fetch users");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

 useEffect(() => {
  const results = (data || []).filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );
  setFilterData(results);
  setCurrentPage(1);
}, [search, data]);

  const indexOfLastUser = currentPage * userPerPage;
  const indexOfFirstUser = indexOfLastUser - userPerPage;
  const currentUsers = filterData.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filterData.length / userPerPage);

  return (
    <div className="min-h-screen bg-gray-200 p-6 flex flex-col items-center">
      <h1 className="text-5xl font-bold mb-6">User List</h1>
      <SearchBar search={search} setSearch={setSearch} />
      {loading && <Loader />}
      {error && <p className="text-red-700 font-medium">{error}</p>}
      {!loading && !error && (
        <>
          <UserTable users={currentUsers} />
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </>
      )}
    </div>
  );
};

export default App;
