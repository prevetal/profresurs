WW = window.innerWidth || document.clientWidth || document.getElementsByTagName('body')[0].clientWidth
WH = window.innerHeight || document.clientHeight || document.getElementsByTagName('body')[0].clientHeight
BODY = document.getElementsByTagName('body')[0]


document.addEventListener('DOMContentLoaded', function() {
	// Who will work slider
	const whoWillWorkSliders = [],
		whoWillWork = document.querySelectorAll('.who_will_work .swiper')

	whoWillWork.forEach((el, i) => {
		el.classList.add('who_will_work_s' + i)

		let options = {
			loop: false,
			speed: 500,
			watchSlidesProgress: true,
			slideActiveClass: 'active',
			slideVisibleClass: 'visible',
			lazy: true,
			pagination: {
				el: el.querySelector('.swiper-pagination'),
				type: 'bullets',
				clickable: true,
				bulletActiveClass: 'active'
			},
			navigation: {
				nextEl: el.querySelector('.swiper-button-next'),
				prevEl: el.querySelector('.swiper-button-prev')
			},
			breakpoints: {
				0: {
					spaceBetween: getCssVar(el, '--spaceBetween-0'),
					slidesPerView: getCssVar(el, '--slidesPerView-0'),
				},
				768: {
					spaceBetween: getCssVar(el, '--spaceBetween-768'),
					slidesPerView: getCssVar(el, '--slidesPerView-768'),
				},
				1280: {
					spaceBetween: getCssVar(el, '--spaceBetween-1280'),
					slidesPerView: getCssVar(el, '--slidesPerView-1280'),
				}
			},
		}

		whoWillWorkSliders.push(new Swiper('.who_will_work_s' + i, options))
	})


	// Certs slider
	const certsSliders = [],
		certs = document.querySelectorAll('.certs .swiper')

	certs.forEach((el, i) => {
		el.classList.add('certs_s' + i)

		let options = {
			loop: false,
			speed: 500,
			watchSlidesProgress: true,
			slideActiveClass: 'active',
			slideVisibleClass: 'visible',
			lazy: true,
			pagination: {
				el: el.querySelector('.swiper-pagination'),
				type: 'bullets',
				clickable: true,
				bulletActiveClass: 'active'
			},
			navigation: {
				nextEl: el.querySelector('.swiper-button-next'),
				prevEl: el.querySelector('.swiper-button-prev')
			},
			breakpoints: {
				0: {
					spaceBetween: getCssVar(el, '--spaceBetween-0'),
					slidesPerView: getCssVar(el, '--slidesPerView-0'),
				},
				768: {
					spaceBetween: getCssVar(el, '--spaceBetween-768'),
					slidesPerView: getCssVar(el, '--slidesPerView-768'),
				},
				1280: {
					spaceBetween: getCssVar(el, '--spaceBetween-1280'),
					slidesPerView: getCssVar(el, '--slidesPerView-1280'),
				}
			},
		}

		certsSliders.push(new Swiper('.certs_s' + i, options))
	})


	// Review slider
	const reviewsSliders = [],
		reviews = document.querySelectorAll('.reviews .swiper')

	reviews.forEach((el, i) => {
		el.classList.add('reviews_s' + i)

		let options = {
			loop: false,
			speed: 500,
			watchSlidesProgress: true,
			slideActiveClass: 'active',
			slideVisibleClass: 'visible',
			lazy: true,
			pagination: {
				el: el.querySelector('.swiper-pagination'),
				type: 'bullets',
				clickable: true,
				bulletActiveClass: 'active'
			},
			navigation: {
				nextEl: el.querySelector('.swiper-button-next'),
				prevEl: el.querySelector('.swiper-button-prev')
			},
			breakpoints: {
				0: {
					spaceBetween: getCssVar(el, '--spaceBetween-0'),
					slidesPerView: getCssVar(el, '--slidesPerView-0'),
				},
				768: {
					spaceBetween: getCssVar(el, '--spaceBetween-768'),
					slidesPerView: getCssVar(el, '--slidesPerView-768'),
				},
				1280: {
					spaceBetween: getCssVar(el, '--spaceBetween-1280'),
					slidesPerView: getCssVar(el, '--slidesPerView-1280'),
				},
				1440: {
					spaceBetween: getCssVar(el, '--spaceBetween-1440'),
					slidesPerView: getCssVar(el, '--slidesPerView-1440'),
				}
			},
			on: {
				init: swiper => setHeight(swiper.el.querySelectorAll('.review')),
				resize: swiper => {
					let items = swiper.el.querySelectorAll('.review')

					items.forEach(el => el.style.height = 'auto')

					setHeight(items)
				}
			}
		}

		reviewsSliders.push(new Swiper('.reviews_s' + i, options))
	})


	$('.review .spoler_btn').click(function(e) {
		e.preventDefault()

		const review = $(this).closest('.review'),
			sliderIndex = $(this).closest('.swiper').attr('class').match(/reviews_s(\d+)/)?.[1]

		$(this).toggleClass('active')
		review.find('.text').toggleClass('show')

		let items = reviewsSliders[sliderIndex].el.querySelectorAll('.review')

		items.forEach(el => el.style.height = 'auto')

		setHeight(items)
	})


	// Cases slider
	const casesSliders = [],
		cases = document.querySelectorAll('.cases .swiper.main')

	cases.forEach((el, i) => {
		el.classList.add('cases_s' + i)

		const cases = el.closest('.cases')

		let options = {
			loop: false,
			speed: 500,
			watchSlidesProgress: true,
			slideActiveClass: 'active',
			slideVisibleClass: 'visible',
			pagination: {
				el: cases.querySelector('.swiper-pagination'),
				type: 'bullets',
				clickable: true,
				bulletActiveClass: 'active'
			},
			navigation: {
				nextEl: cases.querySelector('.swiper-button-next'),
				prevEl: cases.querySelector('.swiper-button-prev')
			},
			breakpoints: {
				0: {
					spaceBetween: getCssVar(el, '--spaceBetween-0'),
					slidesPerView: getCssVar(el, '--slidesPerView-0'),
				},
				1024: {
					spaceBetween: getCssVar(el, '--spaceBetween-1024'),
					slidesPerView: getCssVar(el, '--slidesPerView-1024'),
				},
				1900: {
					spaceBetween: getCssVar(el, '--spaceBetween-1900'),
					slidesPerView: getCssVar(el, '--slidesPerView-1900'),
				}
			},
			on: {
				init: swiper => setHeight(swiper.el.querySelectorAll('.case')),
				resize: swiper => {
					let items = swiper.el.querySelectorAll('.case')

					items.forEach(el => el.style.height = 'auto')

					setHeight(items)
				}
			}
		}

		casesSliders.push(new Swiper('.cases_s' + i, options))
	})


	// Case images slider
	const caseImagesSliders = [],
		caseImages = document.querySelectorAll('.case .images .swiper')

	caseImages.forEach((el, i) => {
		el.classList.add('case_images_s' + i)

		let options = {
			loop: true,
			loopAdditionalSlides: 1,
			speed: 500,
			watchSlidesProgress: true,
			slideActiveClass: 'active',
			slideVisibleClass: 'visible',
			nested: true,
			lazy: true,
			pagination: {
				el: el.querySelector('.swiper-pagination'),
				type: 'bullets',
				clickable: true,
				bulletActiveClass: 'active'
			},
			navigation: {
				nextEl: el.querySelector('.swiper-button-next'),
				prevEl: el.querySelector('.swiper-button-prev')
			},
			spaceBetween: getCssVar(el, '--spaceBetween'),
			slidesPerView: getCssVar(el, '--slidesPerView'),
		}

		caseImagesSliders.push(new Swiper('.case_images_s' + i, options))
	})


	// Services slider
	const servicesSliders = [],
		services = document.querySelectorAll('.services .swiper')

	services.forEach((el, i) => {
		el.classList.add('services_s' + i)

		const cases = el.closest('.services')

		let options = {
			loop: false,
			speed: 500,
			watchSlidesProgress: true,
			slideActiveClass: 'active',
			slideVisibleClass: 'visible',
			pagination: {
				el: cases.querySelector('.swiper-pagination'),
				type: 'bullets',
				clickable: true,
				bulletActiveClass: 'active'
			},
			navigation: {
				nextEl: cases.querySelector('.swiper-button-next'),
				prevEl: cases.querySelector('.swiper-button-prev')
			},
			breakpoints: {
				0: {
					spaceBetween: getCssVar(el, '--spaceBetween-0'),
					slidesPerView: getCssVar(el, '--slidesPerView-0'),
				},
				768: {
					spaceBetween: getCssVar(el, '--spaceBetween-768'),
					slidesPerView: getCssVar(el, '--slidesPerView-768'),
				},
				1024: {
					spaceBetween: getCssVar(el, '--spaceBetween-1024'),
					slidesPerView: getCssVar(el, '--slidesPerView-1024'),
				},
				1280: {
					spaceBetween: getCssVar(el, '--spaceBetween-1280'),
					slidesPerView: getCssVar(el, '--slidesPerView-1280'),
				}
			},
			on: {
				init: swiper => setHeight(swiper.el.querySelectorAll('.service')),
				resize: swiper => {
					let items = swiper.el.querySelectorAll('.service')

					items.forEach(el => el.style.height = 'auto')

					setHeight(items)
				}
			}
		}

		servicesSliders.push(new Swiper('.services_s' + i, options))
	})


	// Fancybox
	const fancyOptions = {
		dragToClose: false,
		placeFocusBack: false,
		l10n: {
			CLOSE: 'Закрыть',
			NEXT: 'Следующий',
			PREV: 'Предыдущий',
			MODAL: 'Вы можете закрыть это модальное окно нажав клавишу ESC'
		},
		on: {
			ready: (fancybox) => {
				const container = fancybox.getContainer()

				const btn = container.querySelector('.is-close-button')

				if (btn) {
					btn.innerHTML = '<svg><use xlink:href="images/sprite.svg#ic_close"></use></svg>'
				}
			},
		}
	}


	// Modals
	$('.modal_btn').click(function(e) {
		e.preventDefault()

		Fancybox.close()

		Fancybox.show(
			[{
				src: `#${e.target.getAttribute('data-modal')}`,
				type: 'inline'
			}],
			fancyOptions
		)
	})


	// Ajax modals
	$('[data-type=ajax]').click(function(e) {
		e.preventDefault()

		Fancybox.show([{
			src: $(this).attr('src'),
			type: 'ajax'
		}], {
			...fancyOptions,
			on: {
				'Carousel.contentReady': (fancybox, carousel, slide) => {
					const container = fancybox.getContainer()

					const btn = container.querySelector('.is-close-button')

					if (btn) {
						btn.innerHTML = '<svg><use xlink:href="images/sprite.svg#ic_close"></use></svg>'
					}


					const scrollable = slide.el.querySelector('.case_info .desc')

					if (!scrollable) return

					const updateFade = () => {
						const { scrollTop, scrollHeight, clientHeight } = scrollable
						const isBottom = scrollTop + clientHeight >= scrollHeight - 1

						scrollable.classList.toggle('is-scrolled-end', isBottom)
						scrollable.classList.toggle('has-more', !isBottom)
					}

					scrollable.addEventListener('scroll', updateFade)
					scrollable._fadeHandler = updateFade

					updateFade()


					// Case images slider
					const caseImages = slide.el.querySelector('.case_info .images .swiper')

					if (caseImages) {
						new Swiper(caseImages, {
							loop: true,
							speed: 500,
							watchSlidesProgress: true,
							slideActiveClass: 'active',
							slideVisibleClass: 'visible',
							spaceBetween: getCssVar(caseImages, '--spaceBetween'),
							slidesPerView: getCssVar(caseImages, '--slidesPerView'),
							lazy: true,
							pagination: {
								el: caseImages.querySelector('.swiper-pagination'),
								type: 'bullets',
								clickable: true,
								bulletActiveClass: 'active'
							},
							navigation: {
								nextEl: caseImages.querySelector('.swiper-button-next'),
								prevEl: caseImages.querySelector('.swiper-button-prev')
							}
						})
					}
				},
			}
		})
	})


	// Zoom images
	Fancybox.bind('.fancy_img', {
		...fancyOptions,
		Image: {
			zoom: false
		},
		Thumbs: {
			autoStart: false
		}
	})


	// Mob. menu
	$('.mob_header .mob_menu_btn').click((e) => {
		e.preventDefault()

		$('.mob_header .mob_menu_btn').toggleClass('active')
		$('body').toggleClass('lock')
		$('.mob_menu').toggleClass('show')
	})


	$('.mob_menu .menu .item a.sub_link').click(function (e) {
		e.preventDefault()

		const parent = $(this).closest('.item')

		parent.find('.sub, .sub_local').addClass('show')
	})


	$('.mob_menu .menu .sub .back_btn').click(function (e) {
		e.preventDefault()

		const parent = $(this).closest('.item')

		parent.find('.sub').removeClass('show')
	})


	// Phone input mask
	const phoneInputs = document.querySelectorAll('input[type=tel]')

	if (phoneInputs) {
		phoneInputs.forEach(el => {
			IMask(el, {
				mask: '+{7} (000) 000-00-00',
				lazy: true
			})
		})
	}


	if (is_touch_device()) {
		const subMenus = document.querySelectorAll('header .menu .sub')

		// Submenu on the touch screen
		$('header .menu .item > a.sub_link').click(function (e) {
			const dropdown = $(this).next()

			if (dropdown.css('visibility') === 'hidden') {
				e.preventDefault()

				subMenus.forEach(el => el.classList.remove('show'))
				dropdown.addClass('show')

				BODY.style = 'cursor: pointer;'
			}
		})

		// Close the submenu when clicking outside it
		document.addEventListener('click', e => {
			if ($(e.target).closest('.menu').length === 0) {
				subMenus.forEach(el => el.classList.remove('show'))

				BODY.style = 'cursor: default;'
			}
		})
	}


	// Smooth scrolling to anchor
	const scrollBtns = document.querySelectorAll('.scroll_btn')

	if (scrollBtns) {
		scrollBtns.forEach(element => {
			element.addEventListener('click', e => {
				e.preventDefault()

				let anchor = element.getAttribute('data-anchor')

				document.getElementById(anchor).scrollIntoView({
					behavior: 'smooth',
					block: 'start'
				}, 1000)
			})
		})
	}


	// Accordion
	$('body').on('click', '.accordion .accordion_item .head', function(e) {
		e.preventDefault()

		let item = $(this).closest('.accordion_item'),
			accordion = $(this).closest('.accordion')

		if (item.hasClass('active')) {
			item.removeClass('active').find('.data').slideUp(300)
		} else {
			accordion.find('.accordion_item').removeClass('active')
			accordion.find('.data').slideUp(300)

			item.addClass('active').find('.data').slideDown(300)
		}
	})


	// Seo text spoler
	$('.seo_text .spoler_btn').click(function(e) {
		e.preventDefault()

		$(this)
			.toggleClass('active')
			.prev('.text_block').toggleClass('opened')
	})


	// Legal information spoler
	$('.legal_information .spoler_btn').click(function(e) {
		e.preventDefault()

		$(this)
			.toggleClass('active')
			.prev('.items').toggleClass('opened')
	})


	// Tabs
	var locationHash = window.location.hash

	$('body').on('click', '.tabs .btn', function(e) {
		e.preventDefault()

		if (!$(this).hasClass('active')) {
			let parent = $(this).closest('.tabs_container'),
				activeTab = $(this).data('content'),
				activeTabContent = $(activeTab),
				level = $(this).data('level')

			parent.find('.tabs:first .btn').removeClass('active')
			parent.find('.tab_content.' + level).removeClass('active')

			$(this).addClass('active')
			activeTabContent.addClass('active')
		}
	})

	if (locationHash && $('.tabs_container').length) {
		let activeTab = $(`.tabs button[data-content="${locationHash}"]`),
			activeTabContent = $(locationHash),
			parent = activeTab.closest('.tabs_container'),
			level = activeTab.data('level')

		parent.find('.tabs:first .btn').removeClass('active')
		parent.find('.tab_content.' + level).removeClass('active')

		activeTab.addClass('active')
		activeTabContent.addClass('active')

		$('html, body').stop().animate({ scrollTop: $activeTabContent.offset().top }, 1000)
	}


	if (is_touch_device()) {
		// Submenu on the touch screen
		$('header .menu .item > a.sub_link').click(function (e) {
			e.preventDefault()

			const dropdown = $(this).next(),
				isOpen = dropdown.hasClass('show')

			$('header .menu .sub').removeClass('show')

			if (!isOpen) {
				dropdown.addClass('show')
			}
		})

		// Close the submenu when clicking outside it
		document.addEventListener('click', e => {
			if ($(e.target).closest('.menu').length === 0) {
				$('header .menu .sub').removeClass('show')
			}
		})
	}
})



window.addEventListener('resize', function () {
	WH = window.innerHeight || document.clientHeight || BODY.clientHeight

	let windowW = window.outerWidth

	if (typeof WW !== 'undefined' && WW != windowW) {
		// Overwrite window width
		WW = window.innerWidth || document.clientWidth || BODY.clientWidth


		// Mob. version
		if (!fakeResize) {
			fakeResize = true
			fakeResize2 = false

			document.getElementsByTagName('meta')['viewport'].content = 'width=device-width, initial-scale=1, maximum-scale=1'
		}

		if (!fakeResize2) {
			fakeResize2 = true

			if (windowW < 375) document.getElementsByTagName('meta')['viewport'].content = 'width=375, user-scalable=no'
		} else {
			fakeResize = false
			fakeResize2 = true
		}
	}
})