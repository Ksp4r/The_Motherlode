const recipeData = {"title":"Lentil Soup","version":"2.3.1","type":"Main","meal":["Main","Soup"],"style":[],"diet":["Vegetarian","Vegan","Lactose Free","Gluten Free","Nut Free"],"hero":["Lentil"],"keyword":[]}

//Version 2.3.1






h = new header(`Lentil Soup`,`Main`);
	h.add('Don’t settle for a bland lentil soup. Make it right, and you’ll have everyone begging for seconds...and thirds! The touch of spices and finishing it off with lemon really lifts this soup to the next level.');

i = new info('Prep Time', '10 min');

i = new info('Cook Time','45 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(2, ' tbsp olive oil');
	i.add(1, ' brown / yellow / white onion','chopped');
	i.add(2, ' cloves garlic','minced');
	i.add(1.25, ' cup carrot','chopped');
	i.add(1.25, ' cup celery','chopped');
	i.add(400, 'g dried lentils','green or brown, rinsed, note 1');
	i.add(400, 'g crushed tomato');
	i.add(1500, 'ml vegetable / chicken broth','low sodium');
	i.add(0.5, ' tsp cumin');
	i.add(0.5, ' tsp coriander');
	i.add(1.5, ' tsp paprika');
	i.add(2, ' dried bay leaves');
	i.add(1, ' lemon','zest and juice');
	i.add(0.25, ' tsp salt');
	i.add(0.25, ' tsp pepper');

i = new ingredient('To Serve:');
	i.add('Chopped fresh parsley','to garnish');
	i.add('Warm bread');
	
m = new method();
	m.add('Heat oil in a large pot over medium heat. Add garlic and onion, cook for 2 minutes.');
	m.add('Add celery and carrot. Cook for 7 - 10 minutes or until softened and the onion is sweet. <note-ref>Don’t rush this step, it is key to the flavour base of the soup.</note-ref>');
	m.add('Add all remaining ingredients except the lemon and salt. Stir. ');
	m.add('Increase heat and bring to a simmer. Scoop scum off the surface and discard. <note-ref>Do this again during cooking if required.</note-ref> Place lid on and turn heat down to medium low. Simmer for 35 - 40 minutes or until lentils are soft.');
	m.add('Remove bay leaves. Using a stick blender, do 2 or 3 quick whizzes to thicken the soup. <note-ref>Or transfer 2 cups to a blender, let it cool slightly, then hold lid with tea towel and blend then transfer back into pot.</note-ref>');
	m.add('Season to taste with salt and pepper. <note-ref>Add a touch of water if you want to adjust soup consistency.</note-ref> Grate over the zest of the lemon then add a squeeze of lemon juice just before serving. Garnish with parsley and serve with warm crusty bread slathered liberally with butter!');

n = new notes();
	n.add('This should work with any type of lentils except Puy Lentils (French lentils, small dark brown/black ones because they hold their shape). Red, yellow, brown, green. The colour of the soup will just be a bit different.');
		n.write('Cook times vary slightly as well so just start checking if the lentils are done at around 30 minutes.');
		n.write('I really urge you to make this with dried lentils if you can. Better texture and flavour compared to canned. However, to make this with canned lentils:');
			n.sub('use 2 x 400g cans (drained and rinsed) and reduce the broth by 1 cup.');
			n.sub('Simmer liquid for 20 minutes before adding the lentils then cook for another 15 minutes. <note-ref>Don’t want to cook canned lentils too much longer otherwise they will turn into mush.</note-ref>');
	n.add('This freezes extremely well! Or keeps in the fridge for 3 to 5 days.');

n = new nutrition();
	n.serve = 421;
	n.energy.cals = 311;
	n.carbs.g = 48;
	n.protein.g = 18;
	n.fat.g = 5;
	n.Na.mg = 111;
	n.K.mg = 925;
	n.fibre.g = 22;
	n.sugar.g = 5;
	n.vitA.IU = 1930;
	n.vitC.mg = 11.5;
	n.Ca.mg = 73;
	n.Fe.mg = 6;
n.show();


