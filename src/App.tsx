import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from './components/_commons/Layout.component';
import NotFound from './pages/NotFound.page';
import Home from './pages/posts';
import CreatePost from './pages/posts/CreatePost';
import UpdatePost from './pages/posts/UpdatePost';
import ProtectedRoute from './components/_commons/ProtectedRoute';
import PostDetail from './pages/posts/PostDetail';
import Categories from './pages/categories';
import About from './pages/about';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/posts/create' element={<ProtectedRoute><CreatePost /></ProtectedRoute>} />
          <Route path='/posts/update/:id' element={<ProtectedRoute><UpdatePost /></ProtectedRoute>} />
          <Route path='/post/:id' element={<PostDetail />} />
          <Route path='/categories' element={<Categories />} />
          <Route path='/about' element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
