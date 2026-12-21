const bands = [
      'The Plot in You',
      'The Devil Wears Prada',
      'Pierce the Veil',
      'Norma Jean',
      'The Bled',
      'Say Anything',
      'The Midway State',
      'We Came as Romans',
      'Counterparts',
      'Oh, Sleeper',
      'A Skylit Drive',
      'Anywhere But Here',
      'An Old Dog'
    ];

    // Helper function to remove leading 'a ', 'an ', or 'the ' for sorting only
    function strip(bandName) {
      return bandName.replace(/^(a |the |an )/i, '').trim();
    }

    // Sort the array using the stripped names
    const sortedBands = bands.sort((a, b) => (strip(a) > strip(b) ? 1 : -1));

    // Render each sorted band as an <li> inside <ul id="band">
    document.querySelector('#band').innerHTML =
      sortedBands.map(band => `<li>${band}</li>`).join('');