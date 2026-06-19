import React from 'react';

const AddStudent = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h3>Add New Student</h3>
      <input type="text" placeholder="Enter Name" />
      <button>Submit</button>
    </div>
  );
};

export default AddStudent;