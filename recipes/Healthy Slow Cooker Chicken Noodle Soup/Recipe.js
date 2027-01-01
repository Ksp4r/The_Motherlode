const recipeData = {"title":"Healthy Slow Cooker Chicken Noodle Soup","version":"2.3.1","type":"Main","meal":["Main","Soup"],"style":[],"diet":["Lactose Free","Nut Free"],"hero":["Chicken Whole"],"keyword":["Slow Cooker"]}

//Version 2.3.1






h = new header(`Healthy Slow Cooker Chicken Noodle Soup`,`Main`);
	h.add('Simple, delicious soup made so much easier when you can whack it all in the slow cooker and let it do it’s thang. If I’m not feeling 100% I cook mine overnight and eat it for brekkie. it’s SO good, especially with the sweet potato noodles.');

i = new info('Prep Time', '10 min');

 i = new info('Cook Time','8 hrs');
  
i = new info('Derivative','Stacy Clare');

i = new ingredient('');
	i.add(1, ' whole chicken');
	i.add(1, ' bunch fresh thyme');
	i.add(6, ' cloves garlic');
	i.add(1, ' brown onion','diced');
	i.add(2, ' carrots','diced');
	i.add(2, ' zucchini','diced');
	i.add(2, ' sprigs celery','diced');
	i.add(6, ' cups broth / water');
	i.add(2, ' tsp salt');
	i.add(1, ' tsp pepper');

i = new ingredient('');
	i.add(300, 'g noodles');
	i.add(420, 'g corn kernels');
	i.add(1, ' bunch chives','diced');
	i.add(0.5, ' bunch parsley','diced');
	i.add(1, ' lemon','juiced');

m = new method('');
	m.add('Pop all your veggies, chicken and broth in your slow cooker. <note-ref>If your lemon isn’t organic i.e it has a coating on it, please don’t put it in. Leave it out and just use the juice at the end.</note-ref>');
	m.add('Fill your slow cooker with broth/water, leaving a 2cm gap from the top. Let it slow cook for 8 hours on low.');
	m.add('When the time is up, pull the thyme and chicken out. Dump your noodles straight into the slow cooker with the corn, and then put the lid back on while you shred the chicken.');
	m.add('When your chicken is shredded, and any leaves plucked off the thyme, stir them into the soup with the diced herbs. Have a taste and season accordingly. You may want some more lemon or a touch more salt and pepper.');



