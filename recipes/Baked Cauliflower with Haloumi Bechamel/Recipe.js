const recipeData = {
	"title":"Baked Cauliflower with Haloumi Bechamel",
	"version":"2.3.1",
	"type":"Main","meal":["Main"],
	"style":[],
	"diet":["Vegetarian","Nut Free"],
	"hero":["Cauliflower","Cheese"],
	"keyword":["Simple"]
}

//Version 2.3.1
h = new header(`Baked Cauliflower with Haloumi Bechamel`,`Main`);
	h.add('Baked cauliflower with haloumi béchamel, is my version of the popular British dish cauliflower cheese. Simply it is cauliflower baked with a cheesy sauce made from roux. I grew up with my mum making this in Cyprus for us and I always enjoyed it. Then when we moved to Australia my aunty would make it, she is the person who taught me how to first make it. And essentially that’s when I learnt to make my own béchamel sauce!');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','40 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Eleni Georges');

i = new ingredient('');
	i.add(0.5, ' large cauliflower','cut in florets');
	i.add(5, 'g garlic','minced');
	i.add(70, 'g salted butter');
	i.add(70, 'g flour');
	i.add(650, 'ml cold milk');
	i.add(100, 'g haloumi','grated, reserve part of it');
	i.add(0.25, ' tsp thyme or rosemary','dried');

m = new method('');
	m.add('Preheat the oven to 200&deg;C. Place the cut cauliflower in a deep dish not very spread out. My round baking dish had a diameter of 21cm.');
	m.add('Start making the bechamel by melting the butter in a pot over a medium heat. Add the minced garlic to cook for 1min but avoid burning it. Add the flour and whisk the roux well. Allow that to cook for 1min while constantly stirring.');
	m.add('Slowly add the milk in two parts. Keep whisking after each time, allow it to come to temperature and thicken. Don’t stop whisking otherwise it will get lumpy. Lastly add the herbs and the grated haloumi, but reserve some to place on top later. Stir everything well. You will notice the béchamel sauce will be a bit thick but that is fine as the cauliflower will release some water during baking.');
	m.add('Pour the bechamel on top of the raw cauliflower and add the reserved grated haloumi on top. Bake for 40min or until golden brown. Serve it warm simply with a salad as a main dish or include it as part of a bigger spread for your guests.');

	


