const recipeData = {"title":"Chicken with Marsala Sauce & White Bean Puree","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chicken with Marsala Sauce & White Bean Puree`,`Main`,`A complete dinner on the table in 15 minutes, made from scratch! The shortcuts that make this possible are: marsala wine in the sauce, cannellini bean puree instead of mashed potato and chicken breast minute steaks which cook quickly and stay moist. You don’t often see marsala sauce with dijon mustard and lemon in it but I find they balance out the sweetness of the marsala well. Without it, the sauce is quite sweet.`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(800, 'g chicken breast minute steaks<note-ref>, Note 1');
	i.add(2, ' tbsp olive oil');
	i.add(2, ' bunches asparagus');
	i.add(0.5, ' tsp salt');
	i.add('Pepper');

i = new ingredient('Creamy Marsala Sauce:');
	i.add(1, ' cup water');
	i.add(0.5, ' cup marsala<note-ref>, Note 2');
	i.add(3, ' tsp dijon mustard');
	i.add(0.5, ' cup cream');
	i.add(2, ' tbsp lemon juice');

i = new ingredient('White Bean Puree:');
	i.add(840, 'g cannellini beans');
	i.add(168, 'ml vegetable/chicken stock');
	i.add(1, ' tbsp extra virgin olive oil');
	i.add(2, ' cloves garlic');

i = new ingredient('Optional Garnish:');
	i.add('Lemon wedges/cheeks');
	i.add('Fresh parsley<note-ref>, finely chopped');

m = new method('White Bean Puree:');
	m.add('Place White Bean Puree ingredients in a small saucepan over high heat. Bring to simmer then turn down to medium and let simmer for 2 minutes. Remove from heat then puree or mash with a fork. Cover and set aside.');

m = new method('Chicken Breast:');
	m.add('Season the chicken breast with salt and pepper.');
	m.add('Heat olive oil in fry pan over high heat. Add chicken breast and cook the first side for 2 minutes, then the second side for 1 minute 30 seconds. Remove chicken from pan onto a plate, cover loosely and leave to rest.<note-ref> The prescribed cooking time assumes the chicken is at room temperature and is 1cm thick.');
	m.add('Add water, marsala and dijon mustard to the pan and return to heat. It should come to a rapid simmer very quickly. Let it simmer for about 1-2 minutes until the liquid has reduced by approximately half. The larger the pan, the faster it will reduce. While it is simmering, stir it and scrape the brown bits off the bottom of the pan to mix in with the sauce. If the mustard hasn’t dissolved properly, grab a whisk and give it a few vigorous stirs and the mustard should mix in.');
	m.add('Add the cream and mix to combine, simmer for 30 seconds. Then add the lemon juice and simmer for 1 minute or so, stirring occasionally, until the sauce has thickened into a light gravy consistency.');
	m.add('The sauce should be well seasoned from the salt and pepper that was used on the chicken, but check and adjust the seasoning to your taste. Remove from heat.');

m = new method('Asparagus:');
	m.add('Rinse asparagus under running water, then shake off excess water and wrap in cling wrap. Microwave on high for 1 minute. Remove from microwave and unwrap immediately otherwise it will overcook. Use a dish towel or oven mitts to do this and be careful when unwrapping it because it will be hot.');

m = new method('To Serve:');
	m.add('Place White Bean Puree on plate, top with chicken and a drizzle of Marsala Sauce. Place asparagus on the side. Scatter with finely chopped parsley and serve with lemon wedges on the side.');

n = new notes();
	n.add('Chicken breast minute steaks are just chicken breast sliced horizontally into thin steaks about 1cm thick. If you Can’t find it or if you prefer to save on cost, just get chicken breast and slice them yourself.');
	n.add('Marsala is a fortified wine like sherry and port. It is thicker and sweeter than red wine. You don’t need an expensive one. In Australia you can pick up a 750ml bottle for around $8 - $10. I bought one in the end of bin barrels for $4. You can substitute the Marsala with port or sherry for this recipe.');

n = new nutrition();
	n.energy = '636cal';
	n.protein.v = '78.1g';
	n.sfat.v = '20.2g';
	n.sfat.v = '2.8g';
	n.chol.v = '177mg';
	n.carbs.v = '31.9g';
	n.sugar.v = '4.5g';
	n.fibre.v = '13g';
	n.Fe.rdi = '50%';
	n.Na.v = '718mg';
	n.K.v = '1.5g';
	n.Ca.rdi = '14%';
	n.vitA.rdi = '21%';
	n.vitC.rdi = '22%';
n.show();
	


