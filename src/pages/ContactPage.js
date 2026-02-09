import React from 'react';
import Contact from '../components/Contact';

const ContactPage = ({ showNotification }) => {
  return (
    <div style={{ paddingTop: '80px' }}>
      <Contact showNotification={showNotification} />
    </div>
  );
};

export default ContactPage;
