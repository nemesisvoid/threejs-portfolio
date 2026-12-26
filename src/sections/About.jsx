import Globe from 'react-globe.gl';
import Button from '../components/Button';
import { useState } from 'react';
import Index from '../components/Index';

const About = () => {
  const [hasCopied, setHasCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText('samsonajibade40@gmail.com');
    setHasCopied(true);
    setTimeout(() => {
      setHasCopied(false);
    }, 5000);
  };
  return (
    <section
      className='c-space my-24'
      id='about'>
      <div className='grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-5 h-full'>
        <div className='col-span-1 xl:row-span-3'>
          <div className='grid-container'>
            <img
              src='/assets/grid1.png'
              alt='grid-1'
              className='sm-h-[276px] h-fit object-contain'
            />

            <div className='mt-auto'>
              <p className='grid-headtext'>Hi I&apos;m Samson</p>
              <p className='grid-subtext'>
                With over 3 years of experience in web development, I create modern, responsive, and user-friendly websites.
              </p>
            </div>
          </div>
        </div>

        <div className='col-span-1 xl:row-span-3'>
          <div className='grid-container'>
            <Index />

            <div>
              <p className='grid-headtext'>Tech Stack</p>
              <p className='grid-subtext'>
                I specialize in Javascript and Typescript with a focus on React, Next.js and web animations for seamless user experience.
              </p>
            </div>
          </div>
        </div>

        <div className='col-span-1 xl:row-span-4'>
          <div className='grid-container'>
            <div className='rounded-3xl w-full sm:h-[326px] h-fit flex items-center justify-center'>
              <Globe
                width={326}
                height={326}
                backgroundColor='rgba(0,0,0,0)'
                backgroundImageOpacity={'0.5'}
                showGraticules
                showAtmosphere
                globeImageUrl='//unpkg.com/three-globe/example/img/earth-night.jpg'
                bumpImageUrl='//unpkg.com/three-globe/example/img/earth-topology.png'
              />
            </div>
            <div>
              <p className='grid-headtext'>I work remotely</p>
              <p className='grid-subtext'>I&apos;m based in Nigeria, with remote work across different timezones.</p>

              <a href='#contact'>
                <Button
                  name='Get in touch'
                  containerClass='w-full mt-12'
                  isBeam
                />
              </a>
            </div>
          </div>
        </div>

        <div className='xl:col-span-2 xl:row-span-3'>
          <div className='grid-container'>
            <img
              src='/assets/grid3.png'
              alt='grid-3'
              className='w-full sm:h-[266px] h-fit object-contain'
            />
            <div>
              <p className='grid-headtext'>Passion for Coding</p>
              <p className='grid-subtext'>
                Coding is more than just a skill for me—it&apos;s a passion that fuels my creativity and problem-solving instincts. Whether it&apos;s
                building dynamic web apps or exploring 3D web development and animations, I am driven by an endless curiosity and a desire to create
                impactful solutions.
              </p>
            </div>
          </div>
        </div>

        <div className='xl:col-span-1 xl:row-span-2'>
          <div className='grid-container'>
            <img
              src='/assets/grid4.png'
              alt='grid-4'
              className='w-full sm:h-[276px] md:h-[126px] h-fit object-cover sm:object-top'
            />
            <div className='space-y-2'>
              <p className='grid-subtext text-center'>Contact me</p>
              <div
                className='copy-container'
                onClick={handleCopy}>
                <img
                  src={hasCopied ? '/assets/tick.svg' : '/assets/copy.svg'}
                  alt='copy'
                />

                <p className='lg:text-xl md:text-lg font-medium text-gray_gradient text-white'>samsonajibade40@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
