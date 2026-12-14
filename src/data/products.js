
const products = [
    {
        id: 1,
        slug: 'panel',

        name: {
            ka: 'სახანძრო სამისამართო მართვის პანელი',
            en: 'Addressable Fire Alarm Control Panel'
        },

        brand: 'Brand name',
        model: 'NW6300',

        price: null,

        description: {
            ka: 'სამისამართო სახანძრო მართვის პანელი გამოიყენება ხანძარსაწინააღმდეგო სიგნალების მიღების, ჩვენებისა და გადაცემისთვის. მას ასევე გააჩნია საკონტროლო სიგნალის გაცემის ფუნქცია. განკუთვნილია მაქსიმუმ 120 დეტექტორისთვის.',
            en: 'The addressable fire alarm control panel is used to receive, display and transmit fire alarm signals. It also supports the transmission of control signals. Designed to support up to 120 detectors.'
        },

        image: '/images/products/panel/1.webp',

        gallery: [
            '/images/products/panel/1.webp',
            '/images/products/panel/2.webp',
            '/images/products/panel/3.webp'
        ],

        documents: {
            ka: '/documents/products/panel/datasheet-ka.pdf'
        },

        specifications: [
            {
                label: { ka: 'სტანდარტი', en: 'Standard' },
                value: 'EN certified'
            },
            {
                label: { ka: 'დაცვის ხარისხი', en: 'Protection Rating' },
                value: 'IP20'
            },
            {
                label: { ka: 'მიწოდების ძაბვა', en: 'Supply Voltage' },
                value: '100-240 VAC, 50/60 Hz'
            },
            {
                label: { ka: 'ოპერაციული ძაბვა', en: 'Operating Voltage' },
                value: '24V DC'
            },
            {
                label: { ka: 'მაქსიმალური დენი', en: 'Maximum Current' },
                value: '2 A @ 24V'
            },
            {
                label: { ka: 'ბატარეა', en: 'Battery' },
                value: '2 × 12V, 1.3Ah'
            },
            {
                label: { ka: 'ქსელის მოხმარება', en: 'Mains Consumption' },
                value: '24W'
            },
            {
                label: { ka: 'მართვის პანელის მუდმივი დენი', en: 'Control Panel DC Current' },
                value: '90-150 mA'
            },
            {
                label: { ka: 'მაქსიმალური გამომავალი დენი', en: 'Maximum Output Current' },
                value: '500 mA @ 28V DC'
            },
            {
                label: { ka: 'მისამართების მაქსიმალური რაოდენობა', en: 'Maximum Number of Addresses' },
                value: '120'
            },
            {
                label: { ka: 'ოპერაციული ტემპერატურა', en: 'Operating Temperature' },
                value: '-10°C to +50°C'
            },
            {
                label: { ka: 'ოპერაციული ტენიანობა', en: 'Operating Humidity' },
                value: '≤ 95%'
            },
            {
                label: { ka: 'მასალა', en: 'Material' },
                value: 'ABC'
            },
            {
                label: { ka: 'ფერი', en: 'Color' },
                value: { ka: 'თეთრი', en: 'White' }
            },
            {
                label: { ka: 'ზომები', en: 'Dimensions' },
                value: '301 × 221 × 70 mm'
            },
            {
                label: { ka: 'წონა', en: 'Weight' },
                value: '2.2 kg'
            }
        ]
    },

    {
        id: 2,
        slug: 'alarm',

        name: {
            ka: 'მისამართიანი სახანძრო სიგნალიზაციის სირენა',
            en: 'Addressable Fire Alarm Siren'
        },

        brand: 'Brand name',
        model: 'FA-410D',

        price: 120, // Temporary price in GEL

        description: {
            ka: 'ეს არის სტრობოსკოპული სიგნალიზაციის მოწყობილობა. ხანძრის დადასტურების შემთხვევაში, მართვის პანელი ააქტიურებს სირენას, რომელიც გამოსცემს ძლიერ ხმოვან და ციმციმა სინათლის სიგნალებს, რათა მიიქციოს ადამიანების ყურადღება და აცნობოს მათ ევაკუაციის დაწყების შესახებ. ეს მოწყობილობა გამოიყენება მხოლოდ ჩვენი კომპანიის მიერ წარმოებულ ხანძარსაწინააღმდეგო მართვის პანელთან ერთად.',
            en: 'This is a strobe alarm device. When a fire is confirmed, the control panel activates the siren, which emits a loud audible alarm and flashing light signals to attract people’s attention and notify them to begin evacuating. This device is designed for use only with our company’s fire alarm control panel.'
        },

        image: '/images/products/alarm/1.webp',

        gallery: [
            '/images/products/alarm/1.webp',
            '/images/products/alarm/2.webp',
            '/images/products/alarm/3.webp',
            '/images/products/alarm/4.webp',
            '/images/products/alarm/5.webp'
        ],

        documents: {
            ka: '/documents/products/alarm/datasheet-ka.pdf'
        },

        specifications: [
            {
                label: { ka: 'ოპერაციული ძაბვა', en: 'Operating Voltage' },
                value: '20-30V DC'
            },
            {
                label: { ka: 'ლოდინის დენი', en: 'Standby Current' },
                value: '≤ 400 µA @ 24V DC'
            },
            {
                label: { ka: 'სიგნალიზაციის ხმის წნევა', en: 'Alarm Sound Pressure Level' },
                value: '> 90 dB @ 1 m'
            },
            {
                label: { ka: 'სიგნალიზაციის დენი', en: 'Alarm Current' },
                value: '≤ 40 mA @ 24V DC'
            },
            {
                label: { ka: 'ლოდინის LED ინდიკატორი', en: 'Standby LED Indicator' },
                value: {
                    ka: 'წითელი LED ციმციმებს ყოველ 12 წამში',
                    en: 'Red LED flashes every 12 seconds'
                }
            },
            {
                label: { ka: 'სინათლის ინტენსივობა', en: 'Light Intensity' },
                value: '≥ 1.2 W·s'
            },
            {
                label: { ka: 'ხმოვანი განგაშის ტიპი', en: 'Alarm Sound Type' },
                value: {
                    ka: 'პოლიციის სირენის ხმა',
                    en: 'Police siren tone'
                }
            },
            {
                label: { ka: 'ციმციმის სიხშირე', en: 'Flash Rate' },
                value: {
                    ka: '60-70-ჯერ წუთში',
                    en: '60-70 flashes per minute'
                }
            },
            {
                label: { ka: 'ოპერაციული ტემპერატურა', en: 'Operating Temperature' },
                value: '-10°C to +50°C'
            },
            {
                label: { ka: 'ოპერაციული ტენიანობა', en: 'Operating Humidity' },
                value: {
                    ka: '≤ 95% RH (კონდენსაციის გარეშე)',
                    en: '≤ 95% RH (non-condensing)'
                }
            },
            {
                label: { ka: 'მასალა', en: 'Material' },
                value: 'ABS'
            },
            {
                label: { ka: 'ზომები', en: 'Dimensions' },
                value: {
                    ka: 'L 125 × W 125 × H 50 მმ',
                    en: 'L 125 × W 125 × H 50 mm'
                }
            },
            {
                label: { ka: 'წონა', en: 'Weight' },
                value: '148 g'
            }
        ]
    },

    {
        id: 3,
        slug: 'button',

        name: {
            ka: 'საგანგაშო ღილაკი (მისამართიანი, სადენიანი)',
            en: 'Addressable Manual Call Point (Wired)'
        },

        brand: 'Brand name',
        model: 'FA-516D',

        price: 35, // Temporary price in GEL

        description: {
            ka: 'მისამართიანი ხელით გასააქტიურებელი სახანძრო შეტყობინების ღილაკი განკუთვნილია საგანგებო სიტუაციის დროს მისამართიან მართვის პანელზე განგაშის სიგნალის ხელით გასაგზავნად. მოწყობილობას აქვს ორი ინდიკატორი: მონიტორინგის რეჟიმში მწვანე LED ყოველ 3 წამში ციმციმებს, ხოლო წითელი ინდიკატორი მიუთითებს, რომ ღილაკი გააქტიურებულია. ეს მოწყობილობა გამოიყენება ჩვენი კომპანიის მიერ წარმოებულ მისამართიან ხანძარსაწინააღმდეგო სიგნალიზაციის მართვის პანელთან ერთად. იგი იყენებს ელექტრონული კოდირების მეთოდს. მისამართის კოდირების შესახებ დეტალებისთვის იხილეთ მისამართის კოდირების ინსტრუქცია.',
            en: 'Addressable manual call points are used to send a manual alarm signal to an addressable control panel in the event of an emergency. The device features two indicators: in monitoring mode, a green LED flashes every 3 seconds, while the red indicator shows that the button has been activated. This device is designed for use with the addressable fire alarm control panel manufactured by our company. It uses an electronic coding method. For details on the addressing procedure, please refer to the address coding instructions.'
        },

        image: '/images/products/button/1.webp',

        gallery: [
            '/images/products/button/1.webp',
            '/images/products/button/2.webp',
            '/images/products/button/3.webp',
            '/images/products/button/4.webp',
            '/images/products/button/5.webp'
        ],

        documents: {
            ka: '/documents/products/button/datasheet-ka.pdf'
        },

        specifications: [
            {
                label: { ka: 'ოპერაციული ძაბვა', en: 'Operating Voltage' },
                value: '20-30V DC'
            },
            {
                label: { ka: 'ლოდინის დენი', en: 'Standby Current' },
                value: '≤ 400 µA @ 24V DC'
            },
            {
                label: { ka: 'განგაშის ინდიკატორი', en: 'Alarm Indicator' },
                value: {
                    ka: 'წითელი LED სწრაფად ინთება',
                    en: 'Red LED lights up rapidly'
                }
            },
            {
                label: { ka: 'სიგნალიზაციის დენი', en: 'Alarm Current' },
                value: '≤ 2 mA @ 24V DC'
            },
            {
                label: { ka: 'ლოდინის LED ინდიკატორი', en: 'Standby LED Indicator' },
                value: {
                    ka: 'წითელი LED ციმციმებს ყოველ 6 წამში',
                    en: 'Red LED flashes every 6 seconds'
                }
            },
            {
                label: { ka: 'კავშირი', en: 'Connection' },
                value: {
                    ka: 'ორი მავთული, არაპოლარული',
                    en: 'Two-wire, non-polarized'
                }
            },
            {
                label: { ka: 'ციმციმის სიხშირე', en: 'Flash Rate' },
                value: {
                    ka: '60-70-ჯერ წუთში',
                    en: '60-70 flashes per minute'
                }
            },
            {
                label: { ka: 'ოპერაციული ტემპერატურა', en: 'Operating Temperature' },
                value: '-10°C to +60°C'
            },
            {
                label: { ka: 'ოპერაციული ტენიანობა', en: 'Operating Humidity' },
                value: {
                    ka: '≤ 95% RH (კონდენსაციის გარეშე)',
                    en: '≤ 95% RH (non-condensing)'
                }
            },
            {
                label: { ka: 'მასალა', en: 'Material' },
                value: 'ABS'
            },
            {
                label: { ka: 'ზომები', en: 'Dimensions' },
                value: {
                    ka: 'L 87 × W 87 × H 58.4 მმ',
                    en: 'L 87 × W 87 × H 58.4 mm'
                }
            },
            {
                label: { ka: 'წონა', en: 'Weight' },
                value: '136 g'
            }
        ]
    },

    {
        id: 4,
        slug: 'detector',

        name: {
            ka: 'კვამლის სამისამართო დეტექტორი',
            en: 'Addressable Smoke Detector'
        },

        brand: 'Brand name',
        model: 'SD-605HD',

        price: null,

        description: {
            ka: 'სამისამართო კვამლის დეტექტორი განკუთვნილია კვამლის აღმოსაჩენად. როდესაც კვამლი შედის დეტექტორის კამერაში და აღწევს განსაზღვრულ კონცენტრაციას, მოწყობილობა გამოსცემს განგაშის სიგნალს. დეტექტორი აერთიანებს კვამლისა და სითბოს სენსორებს.',
            en: 'The addressable smoke detector is designed to detect smoke. When smoke enters the detector chamber and reaches a specified concentration, the device sends an alarm signal. The detector combines smoke and heat sensors.'
        },

        image: '/images/products/detector/1.webp',

        gallery: [
            '/images/products/detector/1.webp',
            '/images/products/detector/2.webp',
            '/images/products/detector/3.webp'
        ],

        documents: {},

        specifications: [
            {
                label: { ka: 'ტიპი', en: 'Type' },
                value: {
                    ka: 'სადენიანი სამისამართო კომბინირებული დეტექტორი (კვამლი + სითბო)',
                    en: 'Wired addressable combined detector (smoke + heat)'
                }
            },
            {
                label: { ka: 'სამუშაო ძაბვა', en: 'Operating Voltage' },
                value: '20-30V DC'
            },
            {
                label: { ka: 'დენის მოხმარება მოლოდინის რეჟიმში', en: 'Standby Current' },
                value: '≤ 400 µA'
            },
            {
                label: { ka: 'დენის მოხმარება განგაშის რეჟიმში', en: 'Alarm Current' },
                value: '≤ 2 mA'
            },
            {
                label: { ka: 'კვამლის მგრძნობელობა', en: 'Smoke Sensitivity' },
                value: '0.08-0.16 dB/m'
            },
            {
                label: { ka: 'კვამლის სენსორი', en: 'Smoke Sensor' },
                value: {
                    ka: 'ფოტოელექტრული',
                    en: 'Photoelectric'
                }
            },
            {
                label: { ka: 'ტემპერატურული ზღვარი', en: 'Temperature Threshold' },
                value: '57°C ± 3°C'
            },
            {
                label: { ka: 'თერმული სენსორი', en: 'Heat Sensor' },
                value: {
                    ka: 'თერმული',
                    en: 'Thermal'
                }
            },
            {
                label: { ka: 'ინდიკაცია', en: 'Indicator' },
                value: {
                    ka: 'წითელი LED ციმციმებს ყოველ 3 წამში მოლოდინის რეჟიმში და განგაშისას ინთება უწყვეტად',
                    en: 'Red LED flashes every 3 seconds in standby mode and stays continuously lit during an alarm'
                }
            },
            {
                label: { ka: 'ოპერაციული ტემპერატურა', en: 'Operating Temperature' },
                value: '-10°C to +50°C'
            },
            {
                label: { ka: 'ოპერაციული ტენიანობა', en: 'Operating Humidity' },
                value: '≤ 95% RH (non-condensing)'
            },
            {
                label: { ka: 'სტანდარტები', en: 'Standards' },
                value: 'EN 54-5, EN 54-7'
            },
            {
                label: { ka: 'მასალა', en: 'Material' },
                value: 'ABC'
            },
            {
                label: { ka: 'ზომები', en: 'Dimensions' },
                value: 'Ø 100 × H 44 mm'
            },
            {
                label: { ka: 'წონა', en: 'Weight' },
                value: '115 g'
            }
        ]
    },

    {
        id: 5,
        slug: 'module',

        name: {
            ka: 'გადართვის სამისამართო მოდული',
            en: 'Addressable Switch Module'
        },

        brand: 'Brand name',
        model: 'MD-103D',

        price: null,

        description: {
            ka: 'სამისამართო გადართვის მოდული გამოიყენება ხანძარსაწინააღმდეგო სიგნალიზაციის მართვის პანელთან ერთად.',
            en: 'The addressable switch module is designed for use with a fire alarm control panel.'
        },

        image: '/images/products/module/1.webp',

        gallery: [
            '/images/products/module/1.webp'
        ],

        documents: {
            ka: '/documents/products/module/datasheet-ka.pdf'
        },

        specifications: [
            {
                label: { ka: 'ოპერაციული ძაბვა', en: 'Operating Voltage' },
                value: '20-30V DC'
            },
            {
                label: { ka: 'ლოდინის LED ინდიკატორი', en: 'Standby LED Indicator' },
                value: {
                    ka: 'წითელი LED ანათებს',
                    en: 'Red LED illuminated'
                }
            },
            {
                label: { ka: 'სიგნალიზაციის LED ინდიკატორი', en: 'Alarm LED Indicator' },
                value: {
                    ka: 'წითელი LED ანათებს',
                    en: 'Red LED illuminated'
                }
            },
            {
                label: { ka: 'ოპერაციული ტემპერატურა', en: 'Operating Temperature' },
                value: '-10°C to +50°C'
            },
            {
                label: { ka: 'ოპერაციული ტენიანობა', en: 'Operating Humidity' },
                value: '≤ 95% RH (non-condensing)'
            },
            {
                label: { ka: 'მასალა', en: 'Material' },
                value: 'ABS'
            },
            {
                label: { ka: 'ზომები', en: 'Dimensions' },
                value: 'L 80 × W 80 × H 37 mm'
            },
            {
                label: { ka: 'წონა', en: 'Weight' },
                value: '86 g'
            },
            {
                label: { ka: 'ფერი', en: 'Color' },
                value: { ka: 'თეთრი', en: 'White' }
            },
            {
                label: { ka: 'მისამართების დიაპაზონი', en: 'Address Range' },
                value: '1-220'
            }
        ]
    },

    {
        id: 6,
        slug: 'address-programmer',

        name: {
            ka: 'სამისამართო კოდირების შიფრატორი',
            en: 'Address Coding Programmer'
        },

        brand: 'Brand name',
        model: 'EN-01D',

        price: null,

        description: {
            ka: 'მისამართების კოდირების შიფრატორი გამოიყენება სისტემაში მოწყობილობებისთვის მისამართების მინიჭებისთვის. მას აქვს ორი ფუნქცია: მოწყობილობაზე მისამართის კოდირება და მოწყობილობაზე უკვე მინიჭებული მისამართის წაკითხვა.',
            en: 'The address coding programmer is used to assign addresses to devices in the system. It has two functions: encoding an address onto a device and reading an address that has already been programmed.'
        },

        image: null,

        gallery: [],

        documents: {},

        specifications: [
            {
                label: { ka: 'ოპერაციული ძაბვა', en: 'Operating Voltage' },
                value: '6V DC'
            },
            {
                label: { ka: 'ბატარეა', en: 'Battery' },
                value: {
                    ka: '4 × AA ელემენტი',
                    en: '4 × AA batteries'
                }
            },
            {
                label: { ka: 'ოპერაციული ტემპერატურა', en: 'Operating Temperature' },
                value: '-10°C to +50°C'
            },
            {
                label: { ka: 'გარანტია', en: 'Warranty' },
                value: {
                    ka: '1 წელი',
                    en: '1 year'
                }
            },
            {
                label: { ka: 'ოპერაციული ტენიანობა', en: 'Operating Humidity' },
                value: '≤ 95% RH (non-condensing)'
            },
            {
                label: { ka: 'მასალა', en: 'Material' },
                value: 'ABS'
            },
            {
                label: { ka: 'ზომები', en: 'Dimensions' },
                value: 'L 167 × W 57 × H 26 mm'
            },
            {
                label: { ka: 'წონა', en: 'Weight' },
                value: '225 g'
            }
        ]
    },

    {
        id: 7,
        slug: 'light',

        name: {
            ka: 'ავარიული განათება 60 LED',
            en: '60 LED Emergency Light'
        },

        brand: 'Brand name',
        model: 'S412-60',

        price: null,

        description: {
            ka: 'ავარიული განათება აღჭურვილია 3.7V 2.0Ah მრავალჯერადი დატენვის ლითიუმის ბატარეით და სატესტო ღილაკით.',
            en: 'The emergency light is equipped with a rechargeable 3.7V 2.0Ah lithium battery and a test button.'
        },

        image: '/images/products/light/1.webp',

        gallery: [
            '/images/products/light/1.webp',
            '/images/products/light/2.webp',
            '/images/products/light/3.webp'
        ],

        documents: {
            ka: '/documents/products/light/datasheet-ka.pdf'
        },

        specifications: [
            {
                label: { ka: 'ელემენტის ტიპი', en: 'Battery Type' },
                value: {
                    ka: 'ლითიუმი',
                    en: 'Lithium'
                }
            },
            {
                label: { ka: 'ბატარეის მოცულობა', en: 'Battery Capacity' },
                value: '2000 mAh'
            },
            {
                label: { ka: 'სინათლის წყარო', en: 'Light Source' },
                value: '60 SMD LEDs'
            },
            {
                label: { ka: 'აქტიური სიმძლავრე', en: 'Active Power' },
                value: '5W'
            },
            {
                label: { ka: 'კვების წყარო', en: 'Power Supply' },
                value: '110-240V AC, 50/60Hz'
            },
            {
                label: { ka: 'სიცოცხლის ხანგრძლივობა', en: 'Lifespan' },
                value: '50,000 hours'
            },
            {
                label: { ka: 'დატენვის დრო', en: 'Charging Time' },
                value: {
                    ka: '3-6 საათი',
                    en: '3-6 hours'
                }
            },
            {
                label: { ka: 'აკუმულატორის მუშაობის ხანგრძლივობა', en: 'Battery Runtime' },
                value: {
                    ka: '240 წუთი (4 საათი)',
                    en: '240 minutes (4 hours)'
                }
            },
            {
                label: { ka: 'ნათების ეფექტურობა', en: 'Luminous Output' },
                value: '150-300 lm'
            },
            {
                label: { ka: 'ფერის ტემპერატურა', en: 'Color Temperature' },
                value: '6000-7500K'
            },
            {
                label: { ka: 'მასალა', en: 'Material' },
                value: 'ABS plastic'
            },
            {
                label: { ka: 'დაცვის ხარისხი', en: 'Protection Rating' },
                value: 'IP30'
            },
            {
                label: { ka: 'ზომები', en: 'Dimensions' },
                value: '340 × 50 × 30 mm'
            }
        ]
    },

    {
        id: 8,
        slug: 'exit',

        name: {
            ka: 'საევაკუაციო მაჩვენებელი EXIT',
            en: 'EXIT Sign'
        },

        brand: 'Brand name',
        model: 'S504',

        price: null,

        description: {
            ka: 'მაღალი ხარისხის საევაკუაციო მაჩვენებელი განკუთვნილია არქიტექტურული და კომერციული პროექტებისთვის, სადაც მნიშვნელოვანია თანამედროვე დიზაინისა და უსაფრთხოების სტანდარტების შერწყმა. დამზადებულია ალუმინისგან და აქვს მოდულური კონსტრუქცია, რაც უზრუნველყოფს ინტერიერთან ჰარმონიულ ინტეგრაციას. ჩაშენებული ლითიუმის ბატარეა უზრუნველყოფს ავარიულ რეჟიმში მუშაობას.',
            en: 'This high-quality exit sign is designed for architectural and commercial projects where modern design and safety standards are important. It features an aluminium construction and modular design for integration into different interiors. Its built-in lithium battery provides operation during power outages.'
        },

        image: '/images/products/exit/1.webp',

        gallery: [
            '/images/products/exit/1.webp',
            '/images/products/exit/2.webp',
            '/images/products/exit/3.webp',
            '/images/products/exit/4.webp',
            '/images/products/exit/5.webp',
            '/images/products/exit/6.webp',
            '/images/products/exit/7.webp',
            '/images/products/exit/8.webp',
            '/images/products/exit/9.webp'
        ],

        documents: {
            ka: '/documents/products/exit/datasheet-ka.pdf'
        },

        specifications: [
            {
                label: { ka: 'ტიპი', en: 'Type' },
                value: {
                    ka: 'ენერგოეფექტური LED ტექნოლოგია',
                    en: 'Energy-efficient LED technology'
                }
            },
            {
                label: { ka: 'ბატარეა', en: 'Battery' },
                value: 'Built-in lithium, 3.7V 300mAh'
            },
            {
                label: { ka: 'სამუშაო ძაბვა', en: 'Operating Voltage' },
                value: '220V AC, 50Hz'
            },
            {
                label: { ka: 'მონტაჟი', en: 'Installation' },
                value: {
                    ka: 'კედელზე ან ჭერზე დასაკიდი',
                    en: 'Wall or ceiling mounted'
                }
            },
            {
                label: { ka: 'ავტონომიური მუშაობის დრო', en: 'Emergency Runtime' },
                value: {
                    ka: '5-6 საათი',
                    en: '5-6 hours'
                }
            },
            {
                label: { ka: 'დატენვის დრო', en: 'Charging Time' },
                value: {
                    ka: '24 საათი (სრული ციკლი)',
                    en: '24 hours (full cycle)'
                }
            },
            {
                label: { ka: 'კორპუსის მასალა', en: 'Housing Material' },
                value: {
                    ka: 'ალუმინი / ცეცხლგამძლე მინა ან პლასტმასი',
                    en: 'Aluminium / fire-resistant glass or plastic'
                }
            },
            {
                label: { ka: 'ზომები', en: 'Dimensions' },
                value: '345 × 140 × 23 mm'
            }
        ]
    },

    {
        id: 9,
        slug: 'exit-stairs',

        name: {
            ka: 'საევაკუაციო მაჩვენებელი კიბით',
            en: 'Exit Sign with Stairs'
        },

        brand: 'Brand name',
        model: 'S504',

        price: null,

        description: {
            ka: 'მაღალი ხარისხის საევაკუაციო მაჩვენებელი განკუთვნილია არქიტექტურული და კომერციული პროექტებისთვის, სადაც მნიშვნელოვანია თანამედროვე დიზაინისა და უსაფრთხოების სტანდარტების შერწყმა. დამზადებულია ალუმინისგან და აქვს მოდულური კონსტრუქცია, რაც უზრუნველყოფს ინტერიერთან ჰარმონიულ ინტეგრაციას. ჩაშენებული ლითიუმის ბატარეა უზრუნველყოფს ავარიულ რეჟიმში მუშაობას.',
            en: 'This high-quality exit sign is designed for architectural and commercial projects where modern design and safety standards are important. It features an aluminium construction and modular design for integration into different interiors. Its built-in lithium battery provides operation during power outages.'
        },

        image: '/images/products/exit-stairs/1.webp',

        gallery: [
            '/images/products/exit-stairs/1.webp',
            '/images/products/exit-stairs/2.webp'
        ],

        documents: {
            ka: '/documents/products/exit/datasheet-ka.pdf'
        },

        specifications: [
            {
                label: { ka: 'ტიპი', en: 'Type' },
                value: {
                    ka: 'ენერგოეფექტური LED ტექნოლოგია',
                    en: 'Energy-efficient LED technology'
                }
            },
            {
                label: { ka: 'ბატარეა', en: 'Battery' },
                value: 'Built-in lithium, 3.7V 300mAh'
            },
            {
                label: { ka: 'სამუშაო ძაბვა', en: 'Operating Voltage' },
                value: '220V AC, 50Hz'
            },
            {
                label: { ka: 'მონტაჟი', en: 'Installation' },
                value: {
                    ka: 'კედელზე ან ჭერზე დასაკიდი',
                    en: 'Wall or ceiling mounted'
                }
            },
            {
                label: { ka: 'ავტონომიური მუშაობის დრო', en: 'Emergency Runtime' },
                value: {
                    ka: '5-6 საათი',
                    en: '5-6 hours'
                }
            },
            {
                label: { ka: 'დატენვის დრო', en: 'Charging Time' },
                value: {
                    ka: '24 საათი (სრული ციკლი)',
                    en: '24 hours (full cycle)'
                }
            },
            {
                label: { ka: 'კორპუსის მასალა', en: 'Housing Material' },
                value: {
                    ka: 'ალუმინი / ცეცხლგამძლე მინა ან პლასტმასი',
                    en: 'Aluminium / fire-resistant glass or plastic'
                }
            },
            {
                label: { ka: 'ზომები', en: 'Dimensions' },
                value: '345 × 140 × 23 mm'
            }
        ]
    },

    {
        id: 10,
        slug: 'exit-arrow',

        name: {
            ka: 'საევაკუაციო მაჩვენებელი ისრით',
            en: 'Exit Sign with Arrow'
        },

        brand: 'Brand name',
        model: 'S504',

        price: null,

        description: {
            ka: 'მაღალი ხარისხის საევაკუაციო მაჩვენებელი განკუთვნილია არქიტექტურული და კომერციული პროექტებისთვის, სადაც მნიშვნელოვანია თანამედროვე დიზაინისა და უსაფრთხოების სტანდარტების შერწყმა. დამზადებულია ალუმინისგან და აქვს მოდულური კონსტრუქცია, რაც უზრუნველყოფს ინტერიერთან ჰარმონიულ ინტეგრაციას. ჩაშენებული ლითიუმის ბატარეა უზრუნველყოფს ავარიულ რეჟიმში მუშაობას.',
            en: 'This high-quality exit sign is designed for architectural and commercial projects where modern design and safety standards are important. It features an aluminium construction and modular design for integration into different interiors. Its built-in lithium battery provides operation during power outages.'
        },

        image: '/images/products/exit-arrow/1.webp',

        gallery: [
            '/images/products/exit-arrow/1.webp',
            '/images/products/exit-arrow/2.webp',
            '/images/products/exit-arrow/3.webp',
            '/images/products/exit-arrow/4.webp',
            '/images/products/exit-arrow/5.webp',
            '/images/products/exit-arrow/6.webp',
            '/images/products/exit-arrow/7.webp',
            '/images/products/exit-arrow/8.webp',
            '/images/products/exit-arrow/9.webp'
        ],

        documents: {
            ka: '/documents/products/exit/datasheet-ka.pdf'
        },

        specifications: [
            {
                label: { ka: 'ტიპი', en: 'Type' },
                value: {
                    ka: 'ენერგოეფექტური LED ტექნოლოგია',
                    en: 'Energy-efficient LED technology'
                }
            },
            {
                label: { ka: 'ბატარეა', en: 'Battery' },
                value: 'Built-in lithium, 3.7V 300mAh'
            },
            {
                label: { ka: 'სამუშაო ძაბვა', en: 'Operating Voltage' },
                value: '220V AC, 50Hz'
            },
            {
                label: { ka: 'მონტაჟი', en: 'Installation' },
                value: {
                    ka: 'კედელზე ან ჭერზე დასაკიდი',
                    en: 'Wall or ceiling mounted'
                }
            },
            {
                label: { ka: 'ავტონომიური მუშაობის დრო', en: 'Emergency Runtime' },
                value: {
                    ka: '5-6 საათი',
                    en: '5-6 hours'
                }
            },
            {
                label: { ka: 'დატენვის დრო', en: 'Charging Time' },
                value: {
                    ka: '24 საათი (სრული ციკლი)',
                    en: '24 hours (full cycle)'
                }
            },
            {
                label: { ka: 'კორპუსის მასალა', en: 'Housing Material' },
                value: {
                    ka: 'ალუმინი / ცეცხლგამძლე მინა ან პლასტმასი',
                    en: 'Aluminium / fire-resistant glass or plastic'
                }
            },
            {
                label: { ka: 'ზომები', en: 'Dimensions' },
                value: '345 × 140 × 23 mm'
            }
        ]
    },

    {
        id: 11,
        slug: 'speaker',

        name: {
            ka: 'კედლის დინამიკი 5-10W',
            en: 'Wall Speaker 5-10W'
        },

        brand: 'Brand name',
        model: '117B',

        price: null,

        description: {
            ka: 'კვადრატული ფორმის კედლის დინამიკი აღჭურვილია დაბალი და მაღალი სიხშირის დინამიკებით. უზრუნველყოფს სუფთა და მკაფიო ჟღერადობას, მაღალ მგრძნობელობასა და ხმის ზუსტ რეპროდუქციას. გამოსადეგია ვოკალისა და მუსიკის გასაჟღერებლად.',
            en: 'A square wall-mounted speaker equipped with low-frequency and high-frequency drivers. It provides clear sound, high sensitivity and accurate audio reproduction. Suitable for voice announcements and music.'
        },

        image: '/images/products/speaker/1.webp',

        gallery: [
            '/images/products/speaker/1.webp',
            '/images/products/speaker/2.webp',
            '/images/products/speaker/3.webp'
        ],

        documents: {},

        specifications: [
            {
                label: { ka: 'დინამიკის ტიპი', en: 'Speaker Configuration' },
                value: {
                    ka: '6.5-დუიმიანი ვუფერი + 2-დუიმიანი ტვიტერი',
                    en: '6.5-inch woofer + 2-inch tweeter'
                }
            },
            {
                label: { ka: 'ნომინალური სიმძლავრე', en: 'Rated Power' },
                value: '5W'
            },
            {
                label: { ka: 'მაქსიმალური სიმძლავრე', en: 'Maximum Power' },
                value: '10W'
            },
            {
                label: { ka: 'სიხშირული დიაპაზონი', en: 'Frequency Response' },
                value: '110Hz-13,000Hz'
            },
            {
                label: { ka: 'მგრძნობელობა', en: 'Sensitivity' },
                value: '98 dB'
            },
            {
                label: { ka: 'სამონტაჟო ზომა', en: 'Cutout Dimensions' },
                value: '232 × 155 mm'
            },
            {
                label: { ka: 'საერთო ზომები', en: 'Overall Dimensions' },
                value: '275 × 200 × 105 mm'
            }
        ]
    },

    {
        id: 12,
        slug: 'microphone',

        name: {
            ka: 'საევაკუაციო სისტემის მიკროფონი',
            en: 'Emergency Announcement Microphone'
        },

        brand: 'Brand name',
        model: 'KC-022',

        price: null,

        description: {
            ka: 'მიკროფონი გამოიყენება საევაკუაციო შემთხვევების დროს განცხადებებისა და ხმოვანი შეტყობინებების სისტემისთვის. წარმოადგენს საკონფერენციო ტიპის მიკროფონს მოქნილი გედის კისრის ღეროთი და ჩართვა-გამორთვის ღილაკიანი სადგამით.',
            en: 'This microphone is used with announcement systems for emergency evacuation situations. It is a conference-style microphone with a flexible gooseneck and a base featuring an on/off button.'
        },

        image: '/images/products/microphone/1.webp',

        gallery: [
            '/images/products/microphone/1.webp',
            '/images/products/microphone/2.webp',
            '/images/products/microphone/3.webp'
        ],

        documents: {},

        specifications: [
            {
                label: { ka: 'კაფსულის ტიპი', en: 'Capsule Type' },
                value: {
                    ka: 'კონდენსატორული',
                    en: 'Condenser'
                }
            },
            {
                label: { ka: 'მიმართულების დიაგრამა', en: 'Polar Pattern' },
                value: {
                    ka: 'კარდიოიდული / ცალმხრივი',
                    en: 'Cardioid / Unidirectional'
                }
            },
            {
                label: { ka: 'სიხშირული დიაპაზონი', en: 'Frequency Response' },
                value: '60Hz-16,000Hz'
            },
            {
                label: { ka: 'მგრძნობელობა', en: 'Sensitivity' },
                value: '-42dB ± 2dB @ 1kHz'
            },
            {
                label: { ka: 'გამომავალი წინაღობა', en: 'Output Impedance' },
                value: '200-600Ω'
            },
            {
                label: { ka: 'კვების წყარო', en: 'Power Supply' },
                value: {
                    ka: 'DC 3V (2 × AA ელემენტი)',
                    en: '3V DC (2 × AA batteries)'
                }
            },
            {
                label: { ka: 'კონსტრუქცია', en: 'Construction' },
                value: {
                    ka: 'მოქნილი გედის კისრის ღერო და სადგამი ბაზა',
                    en: 'Flexible gooseneck and base stand'
                }
            },
            {
                label: { ka: 'ღეროს სიგრძე', en: 'Gooseneck Length' },
                value: 'Approximately 40-45 cm'
            },
            {
                label: { ka: 'მართვის ღილაკი', en: 'Control Button' },
                value: {
                    ka: 'ჩართვა/გამორთვის ღილაკი და LED ინდიკატორი',
                    en: 'On/off button and LED indicator'
                }
            }
        ]
    },

    {
        id: 13,
        slug: 'amplifier',

        name: {
            ka: 'სამაუწყებლო მიქსერი-გამაძლიერებელი 60W',
            en: 'Public Address Mixer Amplifier 60W'
        },

        brand: 'Brand name',
        model: 'J06D 60W',

        price: null,

        description: {
            ka: 'სამაუწყებლო მიქსერი-გამაძლიერებელი განკუთვნილია ხმოვანი შეტყობინებებისა და აუდიო სისტემებისთვის. აქვს ორი დამოუკიდებლად რეგულირებადი ზონა, დისპლეი და დისტანციური მართვის პულტი. მხარს უჭერს USB-ს, SD ბარათს, რადიოსა და Bluetooth-ს.',
            en: 'This public address mixer amplifier is designed for announcement and audio systems. It features two independently adjustable output zones, a display and a remote control. It supports USB, SD cards, radio and Bluetooth.'
        },

        image: '/images/products/amplifier/1.webp',

        gallery: [
            '/images/products/amplifier/1.webp',
            '/images/products/amplifier/2.webp',
            '/images/products/amplifier/3.webp',
            '/images/products/amplifier/4.webp'
        ],

        documents: {},

        specifications: [
            {
                label: { ka: 'ნომინალური გამომავალი სიმძლავრე', en: 'Rated Output Power' },
                value: '60W'
            },
            {
                label: { ka: 'გამომავალი არხები', en: 'Output Channels' },
                value: {
                    ka: '2 ზონა, თითოეულის ხმის დონის დამოუკიდებელი რეგულირებით',
                    en: '2 zones with independent volume control'
                }
            },
            {
                label: { ka: 'სიხშირული დიაპაზონი', en: 'Frequency Response' },
                value: '60Hz-16kHz, ≤ ±2dB'
            },
            {
                label: { ka: 'ჰარმონიული დამახინჯების კოეფიციენტი', en: 'Total Harmonic Distortion' },
                value: '0.1% @ 1kHz, 0dB'
            },
            {
                label: { ka: 'სიგნალი/ხმაურის თანაფარდობა (მიკროფონი)', en: 'Signal-to-Noise Ratio (Microphone)' },
                value: '66dB'
            },
            {
                label: { ka: 'სიგნალი/ხმაურის თანაფარდობა (Line)', en: 'Signal-to-Noise Ratio (Line)' },
                value: '102dB'
            },
            {
                label: { ka: 'მიკროფონის შესასვლელი', en: 'Microphone Inputs' },
                value: '2'
            },
            {
                label: { ka: 'აუდიო შესასვლელი', en: 'Audio Input' },
                value: '1'
            },
            {
                label: { ka: 'აუდიო გამოსასვლელი', en: 'Audio Output' },
                value: '1'
            },
            {
                label: { ka: 'მიკროფონის შესასვლელი მგრძნობელობა', en: 'Microphone Input Sensitivity' },
                value: '-50dB / 600Ω'
            },
            {
                label: { ka: 'ხაზოვანი შესასვლელი მგრძნობელობა', en: 'Line Input Sensitivity' },
                value: '-10dB / 10kΩ'
            },
            {
                label: { ka: 'კვების წყარო', en: 'Power Supply' },
                value: 'AC 110-220V, 50Hz'
            },
            {
                label: { ka: 'მხარდაჭერა', en: 'Supported Media' },
                value: 'USB, SD card, Radio, Bluetooth'
            },
            {
                label: { ka: 'დამატებითი ფუნქციები', en: 'Additional Features' },
                value: {
                    ka: 'დისპლეი, დისტანციური მართვა, Bass და Treble რეგულირება',
                    en: 'Display, remote control, Bass and Treble adjustment'
                }
            },
            {
                label: { ka: 'კორპუსი', en: 'Housing' },
                value: {
                    ka: 'მეტალის კორპუსი, ალუმინის შენადნობის პანელი და სახელური',
                    en: 'Metal housing with aluminium alloy panel and handle'
                }
            },
            {
                label: { ka: 'ზომები', en: 'Dimensions' },
                value: '480 × 310 × 80 mm'
            }
        ]
    }
];

export default products;