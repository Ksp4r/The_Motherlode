const recipeData = {"title":"Chicken Fricassee","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chicken Fricassee`,`Main`,`A traditional French dish, this is essentially a quick chicken stew with a creamy white mushroom sauce. it’s a bit like a white sauce version of the famous French Coq au Vin - but it’s much faster to make! This is a wonderful rustic family meal that’s quick enough for midweek, or to elevate to restaurant level by using homemade chicken stock.`);


i = new info('Prep Time', '20 min');

i = new info('Cook Time', '1, ' hr');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Chicken:');
	i.add(4, ' chicken drumsticks<note-ref>, ~600g, Note 1</note-ref>');
	i.add(4, ' chicken thighs<note-ref>, ~1kg, skin-on, bone-in, Note 1</note-ref>');
	i.add(1, ' tsp cooking salt');
	i.add(0.5, ' tsp black pepper');
	i.add(60, 'g unsalted butter');

i = new ingredient('Stew:');
	i.add(300, 'g white mushrooms<note-ref>, halved if small, or cut in 4-6 if large</note-ref>');
	i.add(2, ' medium brown onions<note-ref>, sliced 0.6cm wide</note-ref>');
	i.add(2, ' cloves garlic<note-ref>, finely minced</note-ref>');
	i.add(1, ' bay leaf');
	i.add(3, ' sprigs thyme<note-ref>, &frac12; tsp dried thyme</note-ref>');
	i.add(30, 'g plain flour');
	i.add(125, 'ml white wine<note-ref>, Note 2</note-ref>');
	i.add(750, 'ml chicken stock<note-ref>, low sodium (preferably homemade!)</note-ref>');
	i.add(0.25, ' tsp cooking salt');
	i.add(0.25, ' tsp black pepper');
	i.add(2, ' tsp parsley<note-ref>, chopped</note-ref>');
	i.add(185, 'ml thickened cream');

m = new method('');
	m.add('Pat chicken dry with paper towels then sprinkle with salt and pepper.');
	m.add('Melt butter over medium-high heat in a large skillet or heavy based pot with a lid. Add chicken thighs, skin side down, and cook for 4-5 minutes until golden brown. Turn and cook the other side for 1 minute then remove to a plate.');
	m.add('Brown the drumsticks, as best you can. I do 3 sides, about 2 minutes each. Then remove from skillet.');
	m.add('Add mushrooms, onion, bay leave and thyme. Cook for 5 minutes until mushroom is lightly golden - they won’t go deep golden brown.');
	m.add('Add garlic and stir for 30 seconds. Add flour and cook for 1 minute.');
	m.add('Add wine and chicken stock. Stir, scraping the base of the pot to dissolve the brown residue stuck to the pan ("fond") into the sauce.');
	m.add('Return chicken back into the sauce with the skin side up.');
	m.add('Once it comes to a simmer, adjust heat so it’s bubbling constantly but not rapidly. Cover with lid and simmer 10 minutes.<note-ref> Medium-low on my stove.</note-ref>');
	m.add('Remove lid and let it simmer for a further 20 minutes. <note-ref>Chicken will be cooked - internal temperature 75&deg;C or slightly higher.</note-ref>');
	m.add('Remove chicken to a plate. Add cream and stir. Once it comes up to a simmer, taste sauce (I know, big ask!), and add more salt if desired.');
	m.add('Return chicken into the sauce then remove from the stove. Sprinkle with parsley and serve! Traditionally served over mashed potato or rice. Also ideal with short pasta like penne, ziti or macaroni.');

n = new notes();
	n.add('Chicken needs to be skin on, bone in pieces so they don’t overcook and dry out. If you are dead set on making this with boneless breast, brown it per recipe, simmer sauce with lid off for 15 minutes (to reduce), then add breast and simmer with lid on for 6 minutes or until internal temperature reaches 65&deg;C. For boneless thigh, do the same except the internal temperature should be 75&deg;C.');
	n.add('Any dry white wine will work great here, though chardonnay is particularly good because it adds good flavour. Don’t use anything too sweet or too woody. ');
	n.add('Non alcoholic substitute: Replace with more chicken stock.');

n = new nutrition();
	n.energy = '792cal';
	n.protein.v = '43g';
	n.fat.v = '57g';	
	n.sfat.v = '25g';
	n.chol.v = '284mg';
	n.carbs.v = '22g';
	n.sugar.v = '7g';
	n.fibre.v = '2g';
	n.Fe.v = '3mg';
	n.Na.v = '1,185mg';
	n.K.v = '1,021mg';
	n.Ca.v = '82mg';
	n.vitA.v = '1,305IU';
	n.vitC.v = '11mg';
n.show();
	


