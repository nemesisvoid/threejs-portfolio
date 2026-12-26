const Footer = () => {
  return (
    <footer className='c-space pt-7 pb-3 flex justify-between  items-center flex-wrap gap-5 my-8 border-t border-black-300'>
      <div className='flex gap-4 items-center flex-wrap'>
        <a
          href='https://github.com/nemesisvoid/'
          target='_blank'
          rel='noopener noreferrer'
          className='social-icon'>
          <img
            src='/assets/github.svg'
            alt='github'
            className='w-2/3 h-2/3'
          />
        </a>

        <a
          href='https://www.instagram.com/nemesisvoid'
          className='social-icon'
          target='_blank'
          rel='noopener noreferrer'>
          <img
            src='/assets/instagram.svg'
            alt='instagram'
            className='w-2/3 h-2/3'
          />
        </a>

        <a
          href='https://www.linkedin.com/in/samson-ajibade-882737306'
          target='_blank'
          rel='noopener noreferrer'
          className='social-icon'>
          <img
            src='/svgs/linkedin.svg'
            alt=''
            className='w-2/3 h-2/3'
          />
        </a>
      </div>
      <p className='text-white-500'>&copy; {new Date().getFullYear()} Samson. All rights reserved</p>
    </footer>
  );
};

export default Footer;
