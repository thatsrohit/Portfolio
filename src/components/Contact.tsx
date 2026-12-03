import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:thatsrohitwork@gmail.com" data-cursor="disable">
                thatsrohitwork@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p><a href="tel:+917494959140">+91 74949 59140</a></p>
            <h4>Location</h4>
            <p>
              <span data-cursor="disable">
                Jhajjar, Haryana, India · Open to remote work
              </span>
            </p>
            <h4>Resume</h4>
            <a className="resume-contact-link" href="/resume/Rohit-Singh-Resume.pdf?v=20261203" download="Rohit-Singh-Resume.pdf">Download updated resume</a>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/thatsrohit"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/thatsrohit"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href="https://x.com/thatsrohit_"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Twitter / X <MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/thatsrohit_/"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Rohit Singh</span>
            </h2>
            <h5>
              <MdCopyright /> {new Date().getFullYear()}
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
