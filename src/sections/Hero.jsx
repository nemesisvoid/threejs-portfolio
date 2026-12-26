import { PerspectiveCamera } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import HackerRoom from '../components/HackerRoom';
import { Suspense } from 'react';
import CanvasLoader from '../components/CanvasLoader';
import { DirectionalLight } from 'three';
import { Leva, useControls } from 'leva';
import { useMediaQuery } from 'react-responsive';
// import Target from '../components/Target';
import ReactLogo from '../components/ReactLogo';
import { calculateSizes } from '../constants';
// import Cube from '../components/Cube';
import RubiksCube from '../components/RubiksCube';
import Rings from '../components/Rings';
import HeroCamera from '../components/HeroCamera';
import Button from '../components/Button';

const Hero = () => {
  // const isMobile = window.innerWidth < 768;
  const isSmall = useMediaQuery({ maxWidth: 440 });
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });

  const sizes = calculateSizes(isSmall, isMobile, isTablet);

  return (
    <section
      className='min-h-screen w-full flex flex-col relative'
      id='home'>
      <div className='w-full mx-auto flex flex-col sm:mt-36 mt-20 c-space gap-3'>
        <p className='text-2xl sm:text-3xl font-medium text-white text-center font-generalsans'>
          Hi, I am Samson <span className='waving-hand'>👋</span>
        </p>
        <p className='hero_tag text-gray_gradient text-center'>Building & Scaling Web Applications</p>
      </div>

      <div className='w-full h-full absolute inset-0'>
        {/* <Leva /> */}
        <Canvas className='w-full h-full'>
          <Suspense fallback={<CanvasLoader />}>
            <PerspectiveCamera
              makeDefault
              position={[0, 0, 30]}
            />
            {/* <DirectionalLight /> */}
            <HeroCamera isMobile={isMobile}>
              <HackerRoom
                position={[isMobile ? -1.5 : -2.5, -10, 8.2]}
                scale={isMobile ? 4.0 : 5.6}
              />
            </HeroCamera>
            <group>
              {/* <Target position={sizes.targetPosition} /> */}
              <ReactLogo position={sizes.reactLogoPosition} />
              {/* <Cube position={sizes.cubePosition} /> */}
              <RubiksCube
                position={sizes.cubePosition}
                scale={sizes.rubiksCubeScale}
              />
              <Rings position={sizes.ringPosition} />
            </group>

            <ambientLight intensity={2} />
            <directionalLight
              intensity={2}
              position={[10, 10, 10]}
            />
          </Suspense>
        </Canvas>
      </div>
      <div className='absolute bottom-2 left-0 right-0 w-full z-10 c-space'>
        <a
          href='#about'
          className='w-fit'>
          <Button
            name={"Let's Work Together"}
            isBeam
            containerClass='sm:w-fit sm:min-w-96 w-full'
          />
        </a>
      </div>
    </section>
  );
};

export default Hero;
