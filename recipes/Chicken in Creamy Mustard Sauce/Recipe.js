const recipeData = {"title":"Chicken in Creamy Mustard Sauce","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Nut Free","Gluten Free"],"hero":["Chicken Thigh"],"keyword":["Fast"]}

//Version 2.3.1






h = new header(`Chicken in Creamy Mustard Sauce`,`Main`);
	h.add('Hereís a really quick way to cook chicken thighs or breast in a simple yet elegant creamy mustard sauce. Mustard adds flavour as well as thickening the sauce while tarragon infuses the sauce with elegant aniseed notes, giving it a very restaurant-y flavour. But even if you donít have fresh tarragon or donít like it, this is absolutely still worth making. In fact, Iíve probably made it as often without tarragon as I have with!');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(700, 'g chicken thigh fillets','skinless and boneless, Note 1');
	i.add(1.5, ' tbsp olive oil');
	i.add(0.5, ' tsp cooking salt');
	i.add(0.25, ' tsp black pepper');
	i.add(2, ' tsp fresh tarragon','optional, finely chopped, Note 2');
	i.add(2, ' tsp parsley','optional, finely chopped');

i = new ingredient('Creamy Mustard Sauce:');
	i.add(125, 'ml thickened cream');
	i.add(1, ' tbsp dijon mustard');
	i.add(1, ' tbsp whole grain mustard');
	i.add(0.25, ' tsp cooking salt');
	i.add(0.25, ' tsp black pepper');
	i.add(2, ' tbsp water','as needed');

m = new method('');
	m.add('Season chicken with the salt and pepper.');
	m.add('Heat oil in a large pan that is not non-stick over medium-high heat. Place chicken in pan smooth side-down and cook for 4 minutes or until deep golden. Turn and cook the other side for 3 minutes until cooked through (internal temperature 72&deg;C). Remove to a plate. If using breast, sear on high for 2 minutes on each side, (target temp 67&deg;C). Scrape any loose black bits out of the pan and discard.<note-ref> Note 3, Note 4');
	m.add('Return the pan to medium heat. Add cream and both mustards. Mix with a wooden spoon until mustard dissolves, scraping up any brown bits stuck to the pan. Once sauce is hot but not simmering, stir in salt, pepper and optional herbs. If getting too thick loosen with a touch of water.');
	m.add('Place chicken on serving plates. Spoon sauce over and enjoy!');

n = new notes();
	n.add('Thighs are juicier but this recipe will work just as well with breast. Use 2 breasts, cut in half horizontally to form 4 steaks, pound to 1cm even thickness. Proceed with recipe but only cook for 2 minutes on each side.');
	n.add('Tarragon has a mild aniseed flavour with subtle vanilla notes, and is a herb commonly used in French cuisine. It gives this simple sauce a little extra finesse and freshness. If you donít have it or donít like it, just leave it out. There is no other herb quite like it (including dried). This sauce is still wonderful without the fresh herbs and Iíve probably made it as often without as I have with the fresh herbs.');
	n.add('Best to use a pan that does not have a non-stick coating so you get brown bits left on the pan from searing the chicken (called ‚Äúfond‚Äù) which adds valuable flavour into this otherwise simple sauce. A well-seasoned cast iron skillet works well, otherwise any other pan thatís not non-stick.');
	n.add('<strong>Thighs: Pull off stove at 72&deg;C, rises to 76&deg;C after resting.');
	n.add('<strong>Breast: Pull off stove at 67&deg;C, rises to 71&deg;C after resting.');
	n.add('Cooked chicken and sauce will keep for 3-4 days in the fridge. Not suitable for freezing (the sauce isnít great if frozen).');

n = new nutrition();
	n.energy.cals = 364;
	n.protein.g = 35;
	n.fat.g = 24;
	n.sfat.g = 9;
	n.chol.mg = 200;
	n.carbs.g = 2;
	n.sugar.g = 1;
	n.fibre.g = 0.5;
	n.Fe.mg = 2;
	n.Na.mg = 683;
	n.K.mg = 502;
	n.Ca.mg = 53;
	n.vitA.IU = 532;
	n.vitC.mg = 1;
n.show();



