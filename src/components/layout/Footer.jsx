import { Link } from 'react-router-dom';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import logoImage from '../../assets/logo31.png';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: '#323032',
        color: '#FFFFFF'
      }}
      className="pt-8 pb-6 sm:pt-16 sm:pb-8"
    >
      <div className="container-custom max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-10 lg:gap-8 mb-6 sm:mb-12">

          {/* Column 1: Brand Info */}
          <div className="flex flex-col items-start">
            <Link to="/" className="flex items-center gap-3 decoration-transparent group mb-3 sm:mb-6">
              <img src={logoImage} alt="Team Trackify Logo" className="h-9 w-auto rounded object-contain transition-transform group-hover:scale-105" />
              <span className="text-2xl font-bold tracking-wide" style={{ color: '#FFFFFF' }}>Team Trackify</span>
            </Link>
            <p className="mb-0 text-[13px] md:text-sm leading-relaxed" style={{ color: '#EDD3FA' }}>
              Deploying Team Trackify across your organization is completely hassle-free. Establish complete visibility over your field operations effortlessly.
            </p>
          </div>

          {/* Column 2: Support (Nav Links) */}
          <div className="flex flex-col items-start lg:pl-10">
            <h4 className="text-[17px] font-bold mb-3 sm:mb-6" style={{ color: '#CEA72C' }}>Support</h4>
            <ul className="space-y-2 sm:space-y-3 p-0 m-0 list-none w-full">
              {[
                { name: 'Home', path: '/' },
                { name: 'About', path: '/about' },
                { name: 'Pricing', path: '/pricing' },
                { name: 'Contact Us', path: '/contact' },
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-[14px] hover:underline transition-all" style={{ color: '#EDD3FA' }}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>



          {/* Column 4: Get In Touch */}
          <div className="flex flex-col items-start">
            <h4 className="text-[17px] font-bold mb-3 sm:mb-6" style={{ color: '#CEA72C' }}>Get In Touch</h4>
            <ul className="space-y-2.5 sm:space-y-4 w-full p-0 m-0 list-none">
              <li className="flex items-center gap-3">
                <PhoneOutlinedIcon sx={{ fontSize: 20, color: '#CEA72C' }} />
                <span className="text-[14px]" style={{ color: '#EDD3FA' }}>+91 8530111646</span>
              </li>
              <li className="flex items-center gap-3 mb-2 sm:mb-6">
                <EmailOutlinedIcon sx={{ fontSize: 20, color: '#CEA72C' }} />
                <span className="text-[14px]" style={{ color: '#EDD3FA' }}>sales@teamtrackify.com</span>
              </li>
            </ul>

            <div className="flex items-center gap-4 mt-6 w-full">
              {[
                { icon: <LinkedInIcon sx={{ fontSize: 20 }} />, href: 'https://www.linkedin.com/company/team-trackify' },
                { icon: <TwitterIcon sx={{ fontSize: 20 }} />, href: 'https://x.com/trackify87' },
                { icon: <FacebookIcon sx={{ fontSize: 20 }} />, href: 'https://www.facebook.com/TeamTrackify' },
                { icon: <InstagramIcon sx={{ fontSize: 20 }} />, href: 'https://www.instagram.com/team_trackify' }
              ].map((social, i) => (
                <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:-translate-y-1" style={{ backgroundColor: 'rgba(206, 167, 44, 0.15)', color: '#CEA72C' }}>
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 text-[13px]" style={{ color: '#EDD3FA', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <p className="m-0">© {currentYear} Team Trackify. All rights reserved.</p>
          <Link to="/privacy-policy" className="hover:underline font-bold" style={{ color: '#CEA72C' }}>
            Privacy Policy
          </Link>
        </div>

      </div>
    </footer>
  );
};

export default Footer;