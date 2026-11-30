const speed = 100;

export const animationTrigger = [
  {
    target: '.bgTop',
    props: {
      y: -25 * speed,
      scale: 1,
    },
    label: 'parallaxStart',
  },
  {
    target: '.bgStar',
    props: {
      y: -50 * speed,
      scale: 1,
    },
    label: 'parallaxStart',
  },
  {
    target: '.mountainBack01',
    props: {
      y: 100 * speed,
      scale: 1,
    },
    label: 'backgroundStart',
  },
  {
    target: '.mountainBack02',
    props: {
      y: 30 * speed,
      scale: 1,
    },
    label: 'backgroundStart',
  },
  {
    target: '.light01',
    props: {
      y: 150 * speed,
      scale: 1,
    },
    label: 'parallaxStart',
  },
  {
    target: '.light02',
    props: {
      y: 150 * speed,
      scale: 1,
    },
    label: 'parallaxStart',
  },
  {
    target: '.mountainFront01',
    props: {
      y: 100 * speed,
      scale: 0,
      attr: {
        fill: '#8edccd',
      },
    },
    label: 'parallaxStart',

    opacity: 0,
  },
  {
    target: '.river',
    props: {
      y: 30 * speed,
      scale: 1,
    },
    label: 'backgroundStart',
  },
  {
    target: '.moon',
    props: {
      y: 100 * speed,
      scale: 0.1,
    },
    label: 'backgroundStart',
  },
  {
    target: '.mountainFill',
    props: {
      y: -10 * speed,
      scale: 3,
      transformOrigin: 'center',
    },
    label: 'parallaxStart',
  },
  {
    target: '.mountainFill',
    props: {
      fill: '#8edccd',
      duration: 0.1,
      transformOrigin: 'center',
    },
    label: 'parallaxStart',
  },
  {
    target: '.mountainFill',
    props: {
      autoAlpha: 0,
      duration: 1,
    },
    label: 'parallaxStart',
  },
  {
    target: '.heroVisual',
    props: {
      autoAlpha: 0,
    },
    label: 'backgroundStart',
  },
];
