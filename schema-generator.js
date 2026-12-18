/*!
 * Free Schema Markup Generator (JSON-LD)
 * Published by Los Angeles SEO Inc (https://losangelesseoinc.com)
 * Live tool: https://losangelesseoinc.com/tools/schema-markup-generator/
 * License: MIT
 *
 * Runs entirely in the browser: no server calls, no tracking. Drafts are saved in localStorage.
 */
(function() {
  'use strict';
  var root = document.getElementById('laseo-tool-schema');
  if (!root) return;
  var app = root.querySelector('.lt-app');

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs)
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k) || attrs[k] == null || attrs[k] === !1) continue;
        if (k === 'text') n.textContent = attrs[k];
        else if (k === 'class') n.className = attrs[k];
        else if (k.indexOf('on') === 0) n.addEventListener(k.slice(2), attrs[k]);
        else n.setAttribute(k, attrs[k] === !0 ? '' : attrs[k])
      }(kids || []).forEach(function(c) {
        if (c != null && c !== !1) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
      });
    return n
  }
  var SUBTYPES = [
    ['LocalBusiness', 'Local business (general)'],
    ['ProfessionalService', 'Professional service'],
    ['Dentist', 'Dentist'],
    ['Physician', 'Doctor / physician'],
    ['MedicalClinic', 'Medical clinic'],
    ['Chiropractor', 'Chiropractor'],
    ['VeterinaryCare', 'Veterinarian'],
    ['LegalService', 'Law firm / legal service'],
    ['Attorney', 'Attorney'],
    ['AccountingService', 'Accountant / CPA'],
    ['InsuranceAgency', 'Insurance agency'],
    ['RealEstateAgent', 'Real estate agent'],
    ['HomeAndConstructionBusiness', 'Home services'],
    ['GeneralContractor', 'General contractor'],
    ['Plumber', 'Plumber'],
    ['Electrician', 'Electrician'],
    ['RoofingContractor', 'Roofing contractor'],
    ['HVACBusiness', 'HVAC'],
    ['HousePainter', 'Painter'],
    ['Locksmith', 'Locksmith'],
    ['MovingCompany', 'Moving company'],
    ['AutoRepair', 'Auto repair'],
    ['AutoBodyShop', 'Auto body shop'],
    ['Restaurant', 'Restaurant'],
    ['CafeOrCoffeeShop', 'Cafe / coffee shop'],
    ['Bakery', 'Bakery'],
    ['BeautySalon', 'Beauty salon'],
    ['HairSalon', 'Hair salon'],
    ['NailSalon', 'Nail salon'],
    ['DaySpa', 'Day spa'],
    ['HealthClub', 'Gym / health club'],
    ['Store', 'Store'],
    ['ChildCare', 'Child care'],
    ['Hotel', 'Hotel'],
    ['TravelAgency', 'Travel agency'],
    ['EmploymentAgency', 'Staffing / employment agency'],
    ['EducationalOrganization', 'School / college (not a LocalBusiness subtype)']
  ];
  var DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  var TYPES = {
    localbusiness: {
      label: 'Local Business',
      intro: 'For businesses with a physical location or service area. Helps Google, Maps and AI assistants confirm your name, address, phone, hours and profiles.',
      fields: [
        ['subtype', 'Business type', 'select', {
          options: SUBTYPES,
          span: !0
        }],
        ['name', 'Business name', 'text', {
          req: !0,
          ph: 'Sunset Family Dental'
        }],
        ['url', 'Website URL', 'url', {
          req: !0,
          ph: 'https://www.example.com/'
        }],
        ['telephone', 'Phone', 'tel', {
          ph: '+1-310-555-0100',
          rec: !0
        }],
        ['email', 'Email', 'email', {}],
        ['street', 'Street address', 'text', {
          req: !0,
          ph: '123 Main St, Suite 200',
          span: !0
        }],
        ['city', 'City', 'text', {
          req: !0,
          ph: 'Los Angeles'
        }],
        ['region', 'State', 'text', {
          ph: 'CA'
        }],
        ['postal', 'ZIP code', 'text', {
          ph: '90025'
        }],
        ['country', 'Country code', 'text', {
          ph: 'US',
          def: 'US'
        }],
        ['lat', 'Latitude', 'text', {
          ph: '34.0522',
          rec: !0,
          hint: 'Right-click your pin in Google Maps to copy it.'
        }],
        ['lng', 'Longitude', 'text', {
          ph: '-118.2437',
          rec: !0
        }],
        ['logo', 'Logo URL', 'url', {
          ph: 'https://www.example.com/logo.png'
        }],
        ['image', 'Photo URL', 'url', {
          rec: !0,
          ph: 'https://www.example.com/storefront.jpg'
        }],
        ['priceRange', 'Price range', 'text', {
          ph: '$$',
          rec: !0
        }],
        ['hasMap', 'Google Maps link', 'url', {
          ph: 'https://maps.google.com/?cid=…'
        }],
        ['areaServed', 'Areas served', 'text', {
          ph: 'Los Angeles, Santa Monica, Beverly Hills',
          hint: 'Separate with commas.',
          span: !0
        }],
        ['description', 'Short description', 'textarea', {
          span: !0
        }],
        ['sameAs', 'Profile links', 'textarea', {
          span: !0,
          ph: 'https://www.facebook.com/…\nhttps://www.yelp.com/biz/…\nhttps://www.linkedin.com/company/…',
          hint: 'One per line: Google Business Profile, Yelp, Facebook, LinkedIn, Instagram, BBB.'
        }],
        ['hours', 'Opening hours', 'hours', {
          span: !0
        }]
      ]
    },
    organization: {
      label: 'Organization',
      intro: 'For your company as a whole (best on the homepage or About page). Connects your brand to its logo and social profiles.',
      fields: [
        ['orgType', 'Type', 'select', {
          options: [
            ['Organization', 'Organization'],
            ['Corporation', 'Corporation'],
            ['NGO', 'Nonprofit (NGO)'],
            ['EducationalOrganization', 'Educational organization'],
            ['MedicalOrganization', 'Medical organization'],
            ['OnlineBusiness', 'Online business']
          ]
        }],
        ['name', 'Organization name', 'text', {
          req: !0
        }],
        ['alternateName', 'Other name', 'text', {
          ph: 'Brand or short name'
        }],
        ['url', 'Website URL', 'url', {
          req: !0
        }],
        ['logo', 'Logo URL', 'url', {
          rec: !0,
          hint: 'At least 112×112 pixels, on a plain background.'
        }],
        ['telephone', 'Phone', 'tel', {}],
        ['email', 'Email', 'email', {}],
        ['foundingDate', 'Year founded', 'text', {
          ph: '2013'
        }],
        ['founder', 'Founder name', 'text', {}],
        ['street', 'Street address', 'text', {
          span: !0
        }],
        ['city', 'City', 'text', {}],
        ['region', 'State', 'text', {}],
        ['postal', 'ZIP code', 'text', {}],
        ['country', 'Country code', 'text', {
          def: 'US'
        }],
        ['description', 'Short description', 'textarea', {
          span: !0
        }],
        ['sameAs', 'Profile links', 'textarea', {
          span: !0,
          rec: !0,
          hint: 'One per line: LinkedIn, Facebook, X, Instagram, YouTube, Wikipedia, Crunchbase.'
        }]
      ]
    },
    faq: {
      label: 'FAQ Page',
      intro: 'For a page with questions and answers. Since 2023 Google shows FAQ rich results only for well-known government and health sites, but FAQ markup still helps search engines and AI tools understand and quote your answers.',
      fields: [
        ['faq', 'Questions', 'faq', {
          span: !0
        }]
      ]
    },
    article: {
      label: 'Article',
      intro: 'For blog posts, news and guides. Tells Google the headline, author, image and dates.',
      fields: [
        ['artType', 'Article type', 'select', {
          options: [
            ['BlogPosting', 'Blog post'],
            ['Article', 'Article'],
            ['NewsArticle', 'News article']
          ]
        }],
        ['headline', 'Headline', 'text', {
          req: !0,
          span: !0
        }],
        ['url', 'Page URL', 'url', {
          rec: !0
        }],
        ['image', 'Featured image URL', 'url', {
          rec: !0
        }],
        ['datePublished', 'Date published', 'date', {
          rec: !0
        }],
        ['dateModified', 'Date updated', 'date', {}],
        ['authorName', 'Author name', 'text', {
          rec: !0
        }],
        ['authorUrl', 'Author page URL', 'url', {
          hint: 'An author bio page builds trust (E-E-A-T).'
        }],
        ['publisherName', 'Publisher (site or company)', 'text', {}],
        ['publisherLogo', 'Publisher logo URL', 'url', {}],
        ['description', 'Summary', 'textarea', {
          span: !0
        }]
      ]
    },
    breadcrumb: {
      label: 'Breadcrumbs',
      intro: 'Shows the page\'s place in your site (Home › Services › Page). Google can show this path in search results instead of the full URL.',
      fields: [
        ['crumbs', 'Breadcrumb trail', 'crumbs', {
          span: !0
        }]
      ]
    },
    person: {
      label: 'Person',
      intro: 'For an author, founder, doctor or attorney bio page. Connects a real person to their job, employer and profiles.',
      fields: [
        ['name', 'Full name', 'text', {
          req: !0
        }],
        ['jobTitle', 'Job title', 'text', {
          ph: 'Founder & CEO'
        }],
        ['url', 'Bio page URL', 'url', {
          rec: !0
        }],
        ['image', 'Photo URL', 'url', {
          rec: !0
        }],
        ['worksFor', 'Works for (company)', 'text', {}],
        ['worksForUrl', 'Company website', 'url', {}],
        ['alumniOf', 'School / university', 'text', {}],
        ['knowsAbout', 'Areas of expertise', 'text', {
          ph: 'SEO, web design, local search',
          hint: 'Separate with commas.'
        }],
        ['description', 'Short bio', 'textarea', {
          span: !0
        }],
        ['sameAs', 'Profile links', 'textarea', {
          span: !0,
          rec: !0,
          hint: 'One per line: LinkedIn, X, professional directories.'
        }]
      ]
    }
  };
  var state = {
    type: 'localbusiness',
    values: {}
  };
  var KEY = 'laseo_schema_draft';
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && TYPES[saved.type]) state = saved
  } catch (e) {}
  state.values = state.values || {};
  var chips = el('div', {
    class: 'lt-chips',
    role: 'tablist',
    'aria-label': 'Schema type'
  });
  var introP = el('p', {
    class: 'lt-muted'
  });
  var formBox = el('div');
  var output = el('pre', {
    class: 'lt-output',
    tabindex: '0',
    'aria-label': 'Generated JSON-LD code'
  });
  var checks = el('div');
  var copyBtn = el('button', {
    type: 'button',
    class: 'lt-btn lt-btn--primary',
    text: 'Copy Code',
    onclick: copy
  });
  app.textContent = '';
  app.appendChild(el('div', {
    class: 'lt-split'
  }, [el('section', {
    class: 'lt-card'
  }, [el('h3', {
    class: 'lt-h3',
    text: '1. Choose a schema type'
  }), chips, introP, el('h3', {
    class: 'lt-h3',
    style: 'margin-top:18px',
    text: '2. Fill in the details'
  }), formBox]), el('section', {
    class: 'lt-card lt-sticky'
  }, [el('h3', {
    class: 'lt-h3',
    text: '3. Copy your JSON-LD'
  }), output, checks, el('div', {
    class: 'lt-actions'
  }, [copyBtn, el('a', {
    class: 'lt-btn lt-btn--outline lt-btn--sm',
    href: 'https://search.google.com/test/rich-results',
    target: '_blank',
    rel: 'noopener',
    text: 'Google Rich Results Test'
  }), el('a', {
    class: 'lt-btn lt-btn--outline lt-btn--sm',
    href: 'https://validator.schema.org/',
    target: '_blank',
    rel: 'noopener',
    text: 'Schema.org Validator'
  }), el('button', {
    type: 'button',
    class: 'lt-btn lt-btn--outline lt-btn--sm',
    text: 'Start over',
    onclick: function() {
      state.values[state.type] = {};
      drawForm();
      gen()
    }
  })]), el('p', {
    class: 'lt-small lt-muted',
    style: 'margin-top:12px',
    text: 'Paste the code into the page\'s <head> or body. In WordPress, use your SEO plugin\'s custom schema field or a code snippet plugin. Only mark up information that visitors can also see on the page.'
  })])]));
  Object.keys(TYPES).forEach(function(k) {
    chips.appendChild(el('button', {
      type: 'button',
      class: 'lt-chip',
      role: 'tab',
      'data-k': k,
      text: TYPES[k].label,
      onclick: function() {
        state.type = k;
        drawForm();
        gen()
      }
    }))
  });

  function vals() {
    return state.values[state.type] || (state.values[state.type] = {})
  }

  function drawForm() {
    chips.querySelectorAll('.lt-chip').forEach(function(c) {
      var on = c.getAttribute('data-k') === state.type;
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
      c.setAttribute('aria-selected', on ? 'true' : 'false')
    });
    var T = TYPES[state.type],
      V = vals();
    introP.textContent = T.intro;
    formBox.textContent = '';
    var grid = el('div', {
      class: 'lt-grid'
    });
    T.fields.forEach(function(f) {
      var key = f[0],
        label = f[1],
        type = f[2],
        o = f[3] || {};
      if (V[key] == null && o.def) V[key] = o.def;
      if (type === 'hours') {
        grid.appendChild(hoursField(V, o));
        return
      }
      if (type === 'faq') {
        grid.appendChild(repeater(V, 'faq', 'Question', [
          ['q', 'Question', 'text'],
          ['a', 'Answer', 'textarea']
        ], 3));
        return
      }
      if (type === 'crumbs') {
        grid.appendChild(repeater(V, 'crumbs', 'Level', [
          ['name', 'Page name', 'text'],
          ['url', 'Page URL', 'url']
        ], 3, [{
          name: 'Home',
          url: ''
        }, {
          name: '',
          url: ''
        }, {
          name: '',
          url: ''
        }]));
        return
      }
      var id = 'lt-sc-' + key,
        inp;
      if (type === 'select') {
        inp = el('select', {
          id: id
        }, o.options.map(function(op) {
          return el('option', {
            value: op[0],
            text: op[1]
          })
        }));
        inp.value = V[key] || o.options[0][0];
        V[key] = inp.value
      } else if (type === 'textarea') {
        inp = el('textarea', {
          id: id,
          placeholder: o.ph || ''
        });
        inp.value = V[key] || ''
      } else {
        inp = el('input', {
          id: id,
          type: type === 'url' ? 'url' : type === 'tel' ? 'tel' : type === 'email' ? 'email' : type === 'date' ? 'date' : 'text',
          placeholder: o.ph || '',
          spellcheck: type === 'text' ? null : 'false'
        });
        inp.value = V[key] || ''
      }
      inp.addEventListener('input', function() {
        V[key] = inp.value;
        gen()
      });
      inp.addEventListener('change', function() {
        V[key] = inp.value;
        gen()
      });
      grid.appendChild(el('div', {
        class: 'lt-field' + (o.span ? ' lt-span' : '')
      }, [el('label', {
        for: id
      }, [label, o.req ? el('em', {
        text: ' (required)'
      }) : o.rec ? el('em', {
        text: ' (recommended)'
      }) : null]), inp, o.hint ? el('div', {
        class: 'lt-hint',
        text: o.hint
      }) : null]))
    });
    formBox.appendChild(grid)
  }

  function hoursField(V) {
    if (!V.hours) V.hours = DAYS.map(function(d, i) {
      return {
        open: i < 5 ? '09:00' : '',
        close: i < 5 ? '17:00' : '',
        closed: i >= 5
      }
    });
    var box = el('div', {
      class: 'lt-field lt-span'
    }, [el('span', {
      class: 'lt-label',
      text: 'Opening hours'
    })]);
    var allDay = el('label', {
      class: 'lt-check',
      style: 'margin:0 0 8px'
    }, [el('input', {
      type: 'checkbox',
      checked: V.open24 ? !0 : null,
      onchange: function(e) {
        V.open24 = e.target.checked;
        drawForm();
        gen()
      }
    }), 'Open 24 hours, 7 days']);
    box.appendChild(allDay);
    if (V.open24) return box;
    DAYS.forEach(function(d, i) {
      var h = V.hours[i];
      var o = el('input', {
        type: 'time',
        value: h.open,
        'aria-label': d + ' opens',
        disabled: h.closed ? !0 : null
      });
      var c = el('input', {
        type: 'time',
        value: h.close,
        'aria-label': d + ' closes',
        disabled: h.closed ? !0 : null
      });
      var x = el('input', {
        type: 'checkbox',
        checked: h.closed ? !0 : null
      });
      o.addEventListener('input', function() {
        h.open = o.value;
        gen()
      });
      c.addEventListener('input', function() {
        h.close = c.value;
        gen()
      });
      x.addEventListener('change', function() {
        h.closed = x.checked;
        o.disabled = c.disabled = x.checked;
        gen()
      });
      box.appendChild(el('div', {
        class: 'lt-hours',
        style: 'margin-bottom:6px'
      }, [el('strong', {
        text: d
      }), o, c, el('label', {
        class: 'lt-check',
        style: 'margin:0'
      }, [x, 'Closed'])]))
    });
    box.appendChild(el('button', {
      type: 'button',
      class: 'lt-link lt-small',
      text: 'Copy Monday\'s hours to all weekdays',
      onclick: function() {
        for (var i = 1; i < 5; i++) V.hours[i] = {
          open: V.hours[0].open,
          close: V.hours[0].close,
          closed: V.hours[0].closed
        };
        drawForm();
        gen()
      }
    }));
    return box
  }

  function repeater(V, key, noun, cols, min, seed) {
    if (!V[key] || !V[key].length) V[key] = seed ? JSON.parse(JSON.stringify(seed)) : Array.apply(null, Array(min)).map(function() {
      var o = {};
      cols.forEach(function(c) {
        o[c[0]] = ''
      });
      return o
    });
    var box = el('div', {
      class: 'lt-field lt-span'
    });
    V[key].forEach(function(row, i) {
      var r = el('div', {
        class: 'lt-repeat'
      }, [el('div', {
        class: 'lt-repeat__head'
      }, [el('span', {
        text: noun + ' ' + (i + 1)
      }), V[key].length > 1 ? el('button', {
        type: 'button',
        class: 'lt-link lt-small',
        text: 'Remove',
        onclick: function() {
          V[key].splice(i, 1);
          drawForm();
          gen()
        }
      }) : null])]);
      cols.forEach(function(c) {
        var id = 'lt-sc-' + key + '-' + i + '-' + c[0];
        var inp = c[2] === 'textarea' ? el('textarea', {
          id: id
        }) : el('input', {
          id: id,
          type: c[2] === 'url' ? 'url' : 'text'
        });
        inp.value = row[c[0]] || '';
        inp.addEventListener('input', function() {
          row[c[0]] = inp.value;
          gen()
        });
        r.appendChild(el('div', {
          class: 'lt-field',
          style: 'margin-bottom:8px'
        }, [el('label', {
          for: id,
          text: c[1]
        }), inp]))
      });
      box.appendChild(r)
    });
    box.appendChild(el('button', {
      type: 'button',
      class: 'lt-btn lt-btn--outline lt-btn--sm',
      text: '+ Add ' + noun.toLowerCase(),
      onclick: function() {
        var o = {};
        cols.forEach(function(c) {
          o[c[0]] = ''
        });
        V[key].push(o);
        drawForm();
        gen()
      }
    }));
    return box
  }

  function t(v) {
    return String(v == null ? '' : v).trim()
  }

  function lines(v) {
    return t(v).split(/\n+/).map(function(x) {
      return x.trim()
    }).filter(function(x) {
      return /^https?:\/\//i.test(x)
    })
  }

  function list(v) {
    return t(v).split(',').map(function(x) {
      return x.trim()
    }).filter(Boolean)
  }

  function prune(o) {
    if (Array.isArray(o)) {
      var a = o.map(prune).filter(function(x) {
        return x != null
      });
      return a.length ? a : null
    }
    if (o && typeof o === 'object') {
      var r = {},
        has = !1;
      for (var k in o) {
        var v = prune(o[k]);
        if (v != null) {
          r[k] = v;
          if (k !== '@type' && k !== '@context') has = !0
        }
      }
      return has ? r : null
    }
    return o === '' || o == null ? null : o
  }

  function address(V) {
    return {
      '@type': 'PostalAddress',
      streetAddress: t(V.street),
      addressLocality: t(V.city),
      addressRegion: t(V.region),
      postalCode: t(V.postal),
      addressCountry: t(V.street) || t(V.city) ? t(V.country) : ''
    }
  }

  function hoursSpec(V) {
    if (V.open24) return [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: DAYS.slice(),
      opens: '00:00',
      closes: '23:59'
    }];
    var groups = {};
    (V.hours || []).forEach(function(h, i) {
      if (h.closed || !h.open || !h.close) return;
      var k = h.open + '-' + h.close;
      (groups[k] = groups[k] || {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [],
        opens: h.open,
        closes: h.close
      }).dayOfWeek.push(DAYS[i])
    });
    return Object.keys(groups).map(function(k) {
      return groups[k]
    })
  }

  function build() {
    var V = vals(),
      d;
    switch (state.type) {
      case 'localbusiness':
        var lat = parseFloat(V.lat),
          lng = parseFloat(V.lng);
        d = {
          '@context': 'https://schema.org',
          '@type': V.subtype || 'LocalBusiness',
          '@id': t(V.url) ? t(V.url).replace(/#.*$/, '') + '#business' : '',
          name: t(V.name),
          description: t(V.description),
          url: t(V.url),
          logo: t(V.logo),
          image: t(V.image),
          telephone: t(V.telephone),
          email: t(V.email),
          priceRange: t(V.priceRange),
          address: address(V),
          geo: isFinite(lat) && isFinite(lng) ? {
            '@type': 'GeoCoordinates',
            latitude: lat,
            longitude: lng
          } : null,
          hasMap: t(V.hasMap),
          areaServed: list(V.areaServed).map(function(c) {
            return {
              '@type': 'City',
              name: c
            }
          }),
          openingHoursSpecification: hoursSpec(V),
          sameAs: lines(V.sameAs)
        };
        break;
      case 'organization':
        d = {
          '@context': 'https://schema.org',
          '@type': V.orgType || 'Organization',
          '@id': t(V.url) ? t(V.url).replace(/#.*$/, '') + '#organization' : '',
          name: t(V.name),
          alternateName: t(V.alternateName),
          url: t(V.url),
          logo: t(V.logo),
          description: t(V.description),
          telephone: t(V.telephone),
          email: t(V.email),
          foundingDate: t(V.foundingDate),
          founder: t(V.founder) ? {
            '@type': 'Person',
            name: t(V.founder)
          } : null,
          address: address(V),
          sameAs: lines(V.sameAs)
        };
        break;
      case 'faq':
        d = {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: (V.faq || []).filter(function(x) {
            return t(x.q) && t(x.a)
          }).map(function(x) {
            return {
              '@type': 'Question',
              name: t(x.q),
              acceptedAnswer: {
                '@type': 'Answer',
                text: t(x.a)
              }
            }
          })
        };
        break;
      case 'article':
        d = {
          '@context': 'https://schema.org',
          '@type': V.artType || 'BlogPosting',
          headline: t(V.headline),
          description: t(V.description),
          image: t(V.image),
          datePublished: t(V.datePublished),
          dateModified: t(V.dateModified) || t(V.datePublished),
          mainEntityOfPage: t(V.url) ? {
            '@type': 'WebPage',
            '@id': t(V.url)
          } : null,
          author: t(V.authorName) ? {
            '@type': 'Person',
            name: t(V.authorName),
            url: t(V.authorUrl)
          } : null,
          publisher: t(V.publisherName) ? {
            '@type': 'Organization',
            name: t(V.publisherName),
            logo: t(V.publisherLogo) ? {
              '@type': 'ImageObject',
              url: t(V.publisherLogo)
            } : null
          } : null
        };
        break;
      case 'breadcrumb':
        d = {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: (V.crumbs || []).filter(function(x) {
            return t(x.name)
          }).map(function(x, i) {
            return {
              '@type': 'ListItem',
              position: i + 1,
              name: t(x.name),
              item: t(x.url)
            }
          })
        };
        break;
      case 'person':
        d = {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: t(V.name),
          jobTitle: t(V.jobTitle),
          url: t(V.url),
          image: t(V.image),
          description: t(V.description),
          worksFor: t(V.worksFor) ? {
            '@type': 'Organization',
            name: t(V.worksFor),
            url: t(V.worksForUrl)
          } : null,
          alumniOf: t(V.alumniOf) ? {
            '@type': 'EducationalOrganization',
            name: t(V.alumniOf)
          } : null,
          knowsAbout: list(V.knowsAbout),
          sameAs: lines(V.sameAs)
        };
        break
    }
    return prune(d) || {
      '@context': 'https://schema.org',
      '@type': 'Thing'
    }
  }

  function issues() {
    var V = vals(),
      T = TYPES[state.type],
      miss = [],
      rec = [],
      warn = [];
    T.fields.forEach(function(f) {
      var o = f[3] || {};
      if (o.req && !t(V[f[0]])) miss.push(f[1]);
      else if (o.rec && !t(V[f[0]])) rec.push(f[1]);
      if (f[2] === 'url' && t(V[f[0]]) && !/^https?:\/\/[^\s]+\.[^\s]+/i.test(t(V[f[0]]))) warn.push(f[1] + ' should be a full address starting with https://');
    });
    var bad = t(V.sameAs).split(/\n+/).map(function(x) {
      return x.trim()
    }).filter(function(x) {
      return x && !/^https?:\/\//i.test(x)
    });
    if (bad.length) warn.push('Profile links must start with https:// (skipped: ' + bad.slice(0, 3).join(', ') + ')');
    if (state.type === 'faq' && !(V.faq || []).some(function(x) {
        return t(x.q) && t(x.a)
      })) miss.push('At least one question with an answer');
    if (state.type === 'breadcrumb') {
      var c = (V.crumbs || []).filter(function(x) {
        return t(x.name)
      });
      if (c.length < 2) miss.push('At least two levels');
      c.slice(0, -1).forEach(function(x) {
        if (!t(x.url)) warn.push('"' + x.name + '" needs a page URL (only the last level may leave it empty)');
      })
    }
    if (state.type === 'localbusiness') {
      if ((V.lat && !isFinite(parseFloat(V.lat))) || (V.lng && !isFinite(parseFloat(V.lng)))) warn.push('Latitude and longitude must be numbers, like 34.0522 and -118.2437');
      if (V.subtype === 'EducationalOrganization') warn.push('Schools aren\'t a LocalBusiness type in schema.org. This still works, but Google treats it as an organization.');
    }
    if (state.type === 'article' && t(V.headline).length > 110) warn.push('Keep the headline under 110 characters.');
    return {
      miss: miss,
      rec: rec,
      warn: warn
    }
  }
  var currentCode = '';

  function gen() {
    var json = JSON.stringify(build(), null, 2).replace(/</g, '\\u003c');
    currentCode = '<script type="application/ld+json">\n' + json + '\n</script>';
    output.textContent = currentCode;
    var I = issues();
    checks.textContent = '';
    if (I.miss.length) checks.appendChild(el('p', {
      class: 'lt-msg lt-msg--warn',
      text: 'Required: ' + I.miss.join(', ') + '.'
    }));
    I.warn.forEach(function(w) {
      checks.appendChild(el('p', {
        class: 'lt-msg lt-msg--warn',
        text: w
      }))
    });
    if (!I.miss.length && !I.warn.length) checks.appendChild(el('p', {
      class: 'lt-msg lt-msg--good',
      text: 'All required fields are filled in.' + (I.rec.length ? ' Recommended to add: ' + I.rec.join(', ') + '.' : '')
    }));
    else if (I.rec.length) checks.appendChild(el('p', {
      class: 'lt-msg lt-msg--info',
      text: 'Recommended: ' + I.rec.join(', ') + '.'
    }));
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch (e) {}
  }

  function copy() {
    var done = function() {
      copyBtn.textContent = 'Copied!';
      setTimeout(function() {
        copyBtn.textContent = 'Copy Code'
      }, 1600)
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(currentCode).then(done, fb);
    else fb();

    function fb() {
      var ta = el('textarea', {
        style: 'position:fixed;opacity:0'
      });
      ta.value = currentCode;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        done()
      } catch (e) {}
      document.body.removeChild(ta)
    }
  }
  drawForm();
  gen()
})();
