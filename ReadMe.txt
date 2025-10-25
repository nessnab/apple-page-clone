@media (max-width: 768px) {
  .navbar {
    display: flex;
    flex-wrap: wrap;
    padding: 5px 20px;
  }

  .nav-links {
    display: none;
    flex-direction: column;
    gap: 20px;
    width: 100%;
    margin-top: 10px;
    /* z-index: 1001; */
  }

  .nav-links.active {
    display: grid;
  }

  .search {
    order: 2;
    flex: 1;
    width: 100%;
    justify-content: flex-start;
    margin-left: 10px;
  }

  .logo {
    order: 1;
  }

  .search-box {
    display: block;
    position: static;
  }

  .search-input {
    margin: 10px 20px;
  }

  .content {
    height: 80vh;
  }

  #iphone  {
    background-image: url('https://www.apple.com/v/home/ci/images/heroes/iphone-17-pro/hero_iphone_17_pro__bknyzxfk2agi_small_2x.jpg');
    background-size: 100%;
    background-position-y: bottom;
  }

  #iphoneAir {
    background-image: url('https://www.apple.com/v/home/ci/images/heroes/iphone-air/hero_iphone_air__0gxyavihpiqu_small_2x.jpg');
  }

  #iphoneAir, #mac, #ipad {
    background-size: cover;
  }

  .hero-title {
    font-size: 2.2rem;
  }

  .sub-title {
    font-size: 1.2rem;
    line-height: 0.9;
  }

  .cta-links {
    padding: 8px 20px;
    font-size: 0.9rem;
  }

  .footer {
    flex-direction: column;
    padding: 20px;
  }

  .footer-links {
    grid-template-columns: 1fr;
  }

  .copyright {
    padding: 10px 20px;
    text-align: center;
  }

  /* MENU TOGGLE */
  .menu-toggle {
    background: none;
    border: none;
    font-size: 1.5rem;
    color: white;
    cursor: pointer;
    display: block;
    order: 3;
    flex: 1;
    justify-content: flex-end;
    text-align: right;
    margin-left: auto;
  }

  .nav-links {
    display: none;
    flex-direction: column;
    width: 100%;
    margin-top: 10px;
  }

  .nav-links.active {
    display: flex;
  }
}

