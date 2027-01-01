const recipeData = {"title":"Beef Stroganoff","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0





base = 4;

new header(`Beef Stroganoff`,`Main`,``);

i = new info('Prep Time', '10 min');
i = new info('Cook Time', '40 min');
i = new serving('Yield', base, 'Serves');

i = new ingredient('');
	i.add(1000, 'g Blade steak / beef stir fry strips<note-ref>, 1cm strips, sliced accros the grain</note-ref>');
	i.add(1, ' onion<note-ref>, cut into thin wedges</note-ref>');
	i.add(2, ' cloves garlic<note-ref>, crushed</note-ref>');
	i.add(200, 'g button mushrooms<note-ref>, thickly sliced</note-ref>');
	i.add(1, ' tbsp tomato paste');
	i.add(2, ' cups beef stock');
	i.add(0.5, ' cup sour cream');
	i.add(1, ' tbsp dijon mustard');
	i.add(2, ' tsp cornflour');
	i.add('Salt and pepper');
	i.add('Pasta / egg noodles');
	i.add('Fresh dill / chives<note-ref>, to serve</note-ref>');


m = new method('');
	m.add('Preheat oven to 180&deg;C. Season the beef with salt and pepper, add a little oil and mix well');
	m.add('Heat a wok or pan, Stir-fry the beef in 3 batches and place in a casserole dish. Add a little oil to the pan, add the onion, garlic and mushrooms and cook until onions soften. Add the tomato paste and stock and stir until the mixture boils. Pour over the beef and stir to combine. In a bowl, combine the sour cream, mustard and cornflour.');
	m.add('Cover the casserole dish, place in the oven and cook for 30-40 minutes or until beef is tender. In the last 10 minutes of cooking time, stir in the sour cream mixture. Serve with pasta or noodles and sprinkle with chopped dill or chives.');


