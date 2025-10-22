import { Link, useNavigate, useParams } from 'react-router-dom';
import { IoIosArrowBack } from 'react-icons/io';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { useEffect, useState } from 'react';
import useCreateDate from '../compounents/UseCreateDate';
import Swal from 'sweetalert2';


const EditNote = ({ notes = [], setNotes }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const date = useCreateDate();

  // حاول نلاقي الملاحظة
  const note = notes.find((item) => item.id === id);

  // حالات إدخال قابلة للتحديث حتى لو note غير موجود أول مرة
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');

  // لو الملاحظة متاحة لاحقًا، حدّث الـ state
  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      setDetails(note.details || '');
    }
  }, [note]);

  // لو الملاحظة فعلاً غير موجودة (مثلاً رابط خاطئ)، نعرض رسالة أو نعيد التوجيه
  if (!note) {
    return (
      <section>
        <header className="create-note__header">
          <Link to="/" className="btn"><IoIosArrowBack /></Link>
        </header>
        <div style={{ padding: '1rem' }}>
          <p>Note not found or still loading. You will be redirected to home.</p>
          <button className="btn" onClick={() => navigate('/')}>Go home</button>
        </div>
      </section>
    );
  }

  const handleForm = (e) => {
    e.preventDefault();
    if (title && details) {
      const newNote = { ...note, title, details, date };
      const newNotes = notes.map((item) => (item.id === id ? newNote : item));
      setNotes(newNotes);
      navigate('/');
    }
  };

  // const handleDelete = () => {
  //   if (window.confirm('Are you sure you want to delete?')) {
  //     const newNotes = notes.filter((item) => item.id !== id);
  //     setNotes(newNotes);
  //     navigate('/');
  //   }
  // };
  const handleDelete = () => {
  Swal.fire({
    title: 'Delete this note?',
    text: "Once deleted, you won't be able to recover it.",
    icon: 'warning',
    background: '#1a0222', // نفس خلفية التطبيق
    color: '#fff',
    showCancelButton: true,
    confirmButtonColor: '#b177ff',
    cancelButtonColor: '#7d50ff',
    confirmButtonText: 'Yes, delete it',
    cancelButtonText: 'Cancel',
    reverseButtons: true,
    customClass: {
      popup: 'delete-popup',
      title: 'delete-title',
      confirmButton: 'delete-confirm-btn',
      cancelButton: 'delete-cancel-btn',
    }
  }).then((result) => {
    if (result.isConfirmed) {
      const newNotes = notes.filter((item) => item.id !== id);
      setNotes(newNotes);
      navigate('/');

      Swal.fire({
        title: 'Deleted!',
        text: 'Your note has been removed successfully.',
        icon: 'success',
        background: '#1a0222',
        color: '#fff',
        showConfirmButton: false,
        timer: 1500,
      });
    }
  });
};
  return (
    <section>
      
      <header className="create-note__header">
        <Link to="/" className="btn"><IoIosArrowBack /></Link>
        <button className="btn lg primary" onClick={handleForm}>Save</button>
        <button className="btn danger" onClick={handleDelete}><RiDeleteBin6Line /></button>
      </header>
       
      <form className="create-note__form" onSubmit={handleForm}>
        <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} autoFocus />
        <textarea rows={28} placeholder="Note details..." value={details} onChange={(e) => setDetails(e.target.value)} />
      </form>
    
    </section>
  );
};

export default EditNote;
