import React, { useRef, useState } from 'react';
import Box from '@mui/material/Box';
import SendIcon from '@mui/icons-material/Send';
import { ScaleBar } from './ArchDiagrams';
import '../assets/styles/Contact.scss';

function Contact() {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const [nameError, setNameError] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<boolean>(false);
  const [messageError, setMessageError] = useState<boolean>(false);

  const form = useRef();

  const sendEmail = (e: any) => {
    e.preventDefault();

    setNameError(name === '');
    setEmailError(email === '');
    setMessageError(message === '');
  };

  return (
    <section className="sheet-wrapper" id="contact">
      <div className="arch-sheet contact-sheet">
        <div className="sheet-running-header">
          <span>SECTION 07 · <span className="running-accent">CORRESPONDENCE &amp; INQUIRY</span></span>
          <span>SHEET 07 / 07</span>
        </div>

        <div className="contact-spread-grid">
          {/* Left Architectural Title Block */}
          <div className="contact-meta-col">
            <div className="plate-header">
              <div className="plate-title-lockup">
                <span className="plate-numeral" aria-hidden="true">07</span>
                <h1 className="plate-title">Contact Me</h1>
              </div>
              <p className="plate-subtitle">Collaboration &amp; Project Inquiries</p>
              <p className="plate-lead">
                Got a project waiting to be realized? Let's collaborate and make it happen!
              </p>
            </div>

            <div className="title-block-table">
              <div className="tb-row">
                <span className="tb-label">AUTHOR</span>
                <span className="tb-val">Chethan R</span>
              </div>
              <div className="tb-row">
                <span className="tb-label">EDUCATION</span>
                <span className="tb-val">B.E. CSD · KSIT (2024–2027)</span>
              </div>
              <div className="tb-row">
                <span className="tb-label">EMAIL</span>
                <span className="tb-val">
                  <a href="mailto:chethancr55621@gmail.com">chethancr55621@gmail.com</a>
                </span>
              </div>
              <div className="tb-row">
                <span className="tb-label">PHONE</span>
                <span className="tb-val">
                  <a href="tel:+916363649180">+91 6363649180</a>
                </span>
              </div>
              <div className="tb-row">
                <span className="tb-label">LOCATION</span>
                <span className="tb-val">Bengaluru, India</span>
              </div>
              <div className="tb-row">
                <span className="tb-label">STATUS</span>
                <span className="tb-val accent-sage">Open to Opportunities</span>
              </div>
            </div>
          </div>

          {/* Right Minimalist Drafting Form */}
          <Box
            ref={form}
            component="form"
            noValidate
            autoComplete="off"
            className="contact-form"
            onSubmit={sendEmail}
          >
            <div className="form-flex">
              <div className={`arch-field ${nameError ? 'has-error' : ''}`}>
                <label htmlFor="contact-name">01 · Your Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="What's your name?"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (nameError) setNameError(false);
                  }}
                />
                {nameError && <span className="field-error">Please enter your name</span>}
              </div>

              <div className={`arch-field ${emailError ? 'has-error' : ''}`}>
                <label htmlFor="contact-email">02 · Email / Phone *</label>
                <input
                  id="contact-email"
                  type="text"
                  placeholder="How can I reach you?"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(false);
                  }}
                />
                {emailError && <span className="field-error">Please enter your email or phone number</span>}
              </div>
            </div>

            <div className={`arch-field ${messageError ? 'has-error' : ''}`}>
              <label htmlFor="contact-message">03 · Message *</label>
              <textarea
                id="contact-message"
                rows={7}
                placeholder="Send me any inquiries or questions"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (messageError) setMessageError(false);
                }}
              />
              {messageError && <span className="field-error">Please enter the message</span>}
            </div>

            <div className="contact-submit-row">
              <button type="submit" className="arch-submit-btn">
                <span>Send Inquiry</span>
                <SendIcon fontSize="small" />
              </button>
            </div>
          </Box>
        </div>

        <div className="sheet-running-footer">
          <ScaleBar label="END OF MONOGRAPH" showNorth />
          <span>DWG NO. DE-07</span>
        </div>
      </div>
    </section>
  );
}

export default Contact;
