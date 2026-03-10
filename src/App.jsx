import React, { useEffect, useState } from 'react'
import { Route, Routes, useNavigate, Navigate } from 'react-router-dom' // <-- Navigate add kiya
import Home from './components/home/Page'
import Header from './components/Header'
import About from './components/about/Page';
import Login from './components/login/Page'
import Signup from './components/signup/Page'
import { validate } from './utils/validation';

function App() {

  const [employee, setEmployee] = useState({});
  const [list, setList] = useState([]);
  const [editId, setEditId] = useState(null);
  const [mount, setMount] = useState(false);
  const navigate = useNavigate();
  const [isAuth, setIsAuth] = useState(localStorage.getItem("isAuth") === "true");
  const [errors, setErrors] = useState({})
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOrder, setSortOrder] = useState('asc')
  let itemPerPage = 5;

  const sortData = [...data].sort((a,b)=>{
    const nameA = a.ename.toLowerCase();
    const nameB = b.ename.toLowerCase();

    return  sortOrder == 'asc' ?
      nameA.localeCompare(nameB)
    :
      nameB.localeCompare(nameA)
  })

  const indexOfLastItem = currentPage * itemPerPage;
  const indexOfFirstItem = indexOfLastItem - itemPerPage;
  const currentItems = sortData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPage = Math.ceil(sortData.length / itemPerPage);

  useEffect(() => {
    let newList = JSON.parse(localStorage.getItem('list')) || [];
    setList(newList);
    setData(newList)

    const authState = localStorage.getItem('isAuth') === 'true';
    setIsAuth(authState);
    setMount(true)
  }, [])

  useEffect(() => {
    if (mount) {
      localStorage.setItem('list', JSON.stringify(list))
    }
  }, [list])

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const error = validate(employee, ['ename', 'email', 'department', 'salary'])
    setErrors(error)

    if (Object.keys(error).length != 0) return;

    if (!editId) {
      setList([...list, { ...employee, id: Date.now() }])
    } else {
      let newList = list.map((val) => {
        if (val.id === editId) {
          return { ...val, ...employee }
        }
        return val
      })
      setList(newList);
      setData(newList)
      navigate('/about')
    }
    setEmployee({});
    setCurrentPage(1)
    setEditId(null);
  }

  const handleDelete = (id) => {
    let newList = list.filter(val => val.id !== id);
    setList(newList)
    setData(newList)
  }

  const handleEdit = (id) => {
    let data = list.find(val => val.id === id);
    setEmployee(data);
    setEditId(id)
    navigate('/')
  }

  const handleSearch = (e) => {

    const { value } = e.target;
    const filtered = list.filter((item) =>
      item.ename.toLowerCase().includes(value.toLowerCase()) ||
      item.email.toLowerCase().includes(value.toLowerCase()) ||
      item.department.toLowerCase().includes(value.toLowerCase())
    );
    setData(filtered);
    localStorage.setItem('search', value);

  }

  const handleSort = () => {
    setSortOrder(sortOrder == 'asc' ? 'desc' : 'asc')
  }

  if (isAuth) {
    return (
      <>
        <Header setIsAuth={setIsAuth} navigate={navigate} handleSearch={handleSearch} />
        <Routes>
          <Route index element={
            <Home
              handleChange={handleChange}
              handleSubmit={handleSubmit}
              employee={employee}
              editId={editId}
              error={errors}
            />
          }
          />
          <Route path='/about' element={
            <About
              handleDelete={handleDelete}
              handleEdit={handleEdit}
              list={currentItems}         
              totalPage={totalPage}        
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              handleSort={handleSort}
            />
          }
          />
          <Route path='/login' element={<Navigate to="/" replace />} />
          <Route path='/signup' element={<Navigate to="/" replace />} />
        </Routes>
      </>
    )
  }

  else {
    return (
      <>
        <Routes>
          <Route path='/signup' element={<Signup navigate={navigate} />} />
          <Route path='/' element={<Login setIsAuth={setIsAuth} navigate={navigate} />} />
          <Route path='*' element={<Navigate to="/" replace />} />
        </Routes>
      </>
    )
  }

}

export default App