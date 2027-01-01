const recipeData = {"title":"Lentil & Roasted Eggplant Salad","version":"2.3.1","type":"Main","meal":["Main","Side","Salad"],"style":[],"diet":["Vegetarian","Gluten Free","Nut Free"],"hero":["Eggplant","Lentil"],"keyword":[]}

//Version 2.3.1






h = new header(`Lentil & Roasted Eggplant Salad`,`Main`);
	h.add('Lentils and roasted eggplant is such a great combination - especially when you infuse the lentils with flavour by cooking them in a seasoned broth, and you try ' + lnk('Oven Roasted Eggplant','my method of roasting eggplant') + ' so they stay plump and juicy inside with great caramelisation on the outside!');
	h.add('Great to serve at a brunch as a main - it holds up well for hours. Serve warm, or at room temp. Serves 3 to 4 as main, 8 - 10 as a side.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '1 day 30 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Tasty Lentils:');
	i.add(200, 'g dried green / brown lentils','note 1');
	i.add(250, 'ml vegetable / chicken broth','or 1 buillon cube + water');
	i.add(375, 'ml  water');
	i.add(1, ' large clove garlic','smashed, skin removed, note 2');
	i.add(5, 'cm Lemon peel','1.5cm width');
	i.add(1, ' bay leaf');
	i.add(2, ' sprigs thyme');
	i.add(1, ' rib celery','optional, broken into 3 - 4');

i = new ingredient('Roasted Eggplant:');
	i.add(700, 'g eggplant','~2 medium, cubed 3cm');
	i.add(2.5, ' tbsp olive oil');
	i.add(0.25, ' tsp salt');
	i.add(0.25, ' tsp pepper');

i = new ingredient('Garlic Lemon Dressing:');
	i.add(2, ' tbsp lemon juice','or cider / white wine / red wine vinegar');
	i.add(4, ' tbsp extra virgin olive oil');
	i.add(1, ' tsp Dijon mustard');
	i.add(1, ' clove garlic','minced');
	i.add(1, ' tsp thyme leaves','or &frac12; tsp dried thyme, or other herbs, note 3');
	i.add(1, ' tsp sugar','optional');
	i.add(0.5, ' tsp salt');
	i.add(0.5, ' tsp black pepper');

i = new ingredient('Salad:');
	i.add(250, 'g cherry tomatoes','halved');
	i.add(2, ' handfuls rocket / arugula lettuce','torn 5cm');
	i.add(60, 'g feta','crumbled, more to taste');

m = new method();
	m.add('Shake together all dressing ingredients in a jar to combine.');

m = new method('Cook the Lentils:');
	m.add('Place Lentil ingredients in a saucepan, bring to simmer over medium heat. Place lid on then lower heat to medium low so it’s simmering gently.');
	m.add('Cook for 20 minutes for al dente, <note-ref>my preference,</note-ref> or 25 minutes for soft, stirring occasionally.');
	m.add('Drain, then pick out all the flavouring bits. <note-ref>Garlic etc.</note-ref> BRIEFLY rinse to get grit off. <note-ref>don’t wash off all the flavour!</note-ref> Shake off excess water well.');
	
m = new method('Roast the Eggplant:');
	m.add('Preheat the oven to 240&deg;C. Line a tray with baking paper.');
	m.add('Place the eggplant in large bowl, drizzle with oil, salt and pepper. Toss well.');
	m.add('Spread the eggplant on the tray and roast 20 minutes. Flip, then roast for a further 10 minutes. <note-ref>Edges should be caramelised and insides should be soft, but not shrivelled up and dismal.');
	
m = new method('Assemble & Serve:');
	m.add('Add tomato and rocket into lentils, drizzle over most of the Dressing then toss.');
	m.add('Pour onto serving platter. Pile over eggplant.');
	m.add('Drizzle eggplant with remaining Dressing and sprinkle with feta. Serve warm or at room temp! Great with a side of crusty bread or ' + lnk('Easy Flatbread','Flatbread.'));
	
n = new notes();
	n.add('Green or brown lentils are best here as they hold their shape well when cooked. French lentils (Puy lentils) work great too, they are a little firmer. I don’t recommend red or yellow lentils, they get too soft.');
		n.write('<strong>Canned Lentils:</strong> Use 2 cans, drain and rinse, then microwave briefly until warmed through. Pour over some of the dressing (hot lentils soak up flavour better), stir then leave to marinate for 1 hr+ (even overnight is fine). Then proceed with recipe.');
	n.add('Smash the garlic with the side of a knife, hit palm down on it to make the garlic burst open but (mostly) hold together. This release garlic flavour into the broth but is still easy to pick out at the end.');
	n.add('I’m particularly fond of thyme with eggplant. But parsley, chives or finely chopped green onions or work very well. Coriander/cilantro is excellent as well and will give it a Middle Eastern vibe.');
	n.add('keeps well for 2 to 3 days! Eggplant does get sweaty (it’s a juicy veg, it’s inevitable!) but it’s still a fabulously "meaty" satisfying salad. Be sure to bring to room temp or even warm it up a touch, and toss well. Might need a fresh squeeze of lemon.');

n = new nutrition();
	n.energy.cals = 512;
	n.carbs.g = 50;
	n.protein.g = 21;
	n.fat.g = 27;
	n.sfat.g = 6;
	n.chol.mg = 13;
	n.Na.mg = 645;
	n.K.mg = 1071;
	n.fibre.g = 23;
	n.sugar.g = 9;
	n.vitA.IU = 559;
	n.vitC.mg = 20;
	n.Ca.mg = 139;
	n.Fe.mg = 6;
n.show();


