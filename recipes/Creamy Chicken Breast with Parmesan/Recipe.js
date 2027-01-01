const recipeData = {"title":"Creamy Chicken Breast with Parmesan","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Creamy Chicken Breast with Parmesan`,`Main`,``);

i = new info('Prep Time', '2 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','The Big Mans World');

i = new ingredient('');
	i.add(4, ' x 170g chicken breast fillets<note-ref>skinless and boneless');
	i.add(0.5, ' tsp salt');
	i.add(0.5, ' tsp pepper');
	i.add(2, ' tbsp butter<note-ref>, or olive oil');
	i.add(1, ' clove garlic');
	i.add(0.75, ' cup chicken broth');
	i.add(1, ' cup thickened cream');
	i.add(0.5, ' cup parmesan');
	i.add(2, ' cups baby spinach<note-ref>, loosely packed');
	i.add(0.25, ' cup sun dried tomatoes<note-ref>, packed in oil');

m = new method('');
	m.add('Season the chicken breast with salt and pepper. Add the butter to a large non-stick skillet and place it over medium heat. Once hot, add the chicken breast fillets and cook for 7-8 minutes, flipping halfway through. Once the chicken is no longer pink, transfer to a plate and set aside.');
	m.add('Add the garlic to the hot skillet and cook for 30-seconds. Add the chicken broth and let it simmer for 5-6 minutes, or until it starts to reduce. Add the heavy cream and bring it to a boil. Once boiling, stir through the parmesan cheese, baby spinach, and parmesan cheese. Reduce the heat to low and add the chicken back. Let everything simmer for 5-6 minutes, or until the sauce has thickened.');
	m.add('Remove the skillet from the heat and serve the chicken immediately.');

n = new notes();
	n.label('Storage:');
	n.add('Leftovers can be stored in the refrigerator, covered, for up to 5 days.');

	n.label('Freezing:');
	n.add('Place the cooled dinner in an airtight container and store it in the freezer for up to 6 months.');

n = new nutrition();
	n.energy = '243kcal';
	n.protein.v = '30g';
	n.fat.v = '12g';
	n.carbs.v = '5g';
	n.fibre.v = '1g';
	n.Fe.v = '2mg';
	n.Na.v = '862mg';
	n.K.v = '792mg';
	n.Ca.v = '183mg';
	n.vitA.v = '1,775IU';
	n.vitC.v = '12mg';
n.show();
	


