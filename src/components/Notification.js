import React from 'react';

const Notification = ({ show, message }) => {
  if (!show) return null;

  return (
    <div className="notification">
      {message}
    </div>
  );
};

export default Notification;
