const recipeData = {"title":"Chicken Rissoles","version":"3.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Chicken Rissoles`,`Side`,`The chicken version of the beloved Aussie beef rissoles! you’ll love the oozy little pockets of cheese.`);

i = new info('Prep Time', '15min');

i = new info('Cook Time', '20 min');

i = new serving('Yield', 16, 'Rissoles');

i = new info('Derivative', 'RecipeTin Eats');

{let i = new ingredient('Rissoles:');
	i.add(500, 'g chicken mince<note-ref>, excess liquid drained, Note 1</note-ref>');
	i.add(1, ' medium carrot<note-ref>, grated on shallow angle, Note 2</note-ref>');
	i.add(1, ' medium zucchini<note-ref>, grated on shallow angle, Note 2</note-ref>');
	i.add(1, ' egg');
	i.add(150, 'g Colby cheese<note-ref>, shredded, Note3</note-ref>');
	i.add(45, 'g panko breadcrumbs<note-ref>, Note 4</note-ref>');
	i.add(1, ' tbsp parsley<note-ref>, optional, finely chopped</note-ref>');
	i.add(1, ' tsp cooking salt');
	i.add(0.5, ' tsp black pepper');
i = new ingredient('Cooking & Serving:');
	i.add(2, ' tbsp canola oil');
	i.add('Ketchup<note-ref>, for dipping</note-ref>');

}

m = new method('');
m.add('Preheat oven to 100&deg;C (all oven types), to keep cooked rissoles warm. Place a rack over a tray.');
m.add('Mix all the rissole ingredients together in a bowl using a wooden spoon.');
m.add('Wet your hands (stops the mixture sticking all over your hands). Measure out just shy of &frac14; cup and shape into a 6 cm wide x 1.5cm thick pattie.<note-ref> See Note 1 if your mixture is too loose.</note-ref>');
m.add('Heat 1 tbsp oil in a large non-stick pan over medium high heat. Cook 5-6 rissoles at the time, 3-4 minutes on each side, until beautifully golden.<note-ref> Note 5 for baking</note-ref>');
m.add('Transfer to the rack on the tray and keep warm in the oven. Add more oil as needed and cook remaining rissoles. Serve straight away with ketchup for dipping!');

n = new notes();
n.add('Chicken mince can be quite watery. If there is liquid pooled in the packet, drain and discard first. Don’t let it get into the meat mixture else it may be too loose. If your mixture really is sloppy (older chicken mince can be really wet), add extra panko. However really try to minimise the panko, because the more excess panko you use, the less juicy your rissoles will be.');
n.add('The goal is to grate short rather than long strands. To do this, hold the carrot/zucchini perpendicular to the box grater as you grate. This will make the shortest strands. If you hold them on a steep angle, you will get long strands which isn’t ideal here. Feel free to double up on either carrot or zucchini if you want more vegetables.');
n.add('Most cheeses will actually work (because, cheese!) But the ideal cheese has flavour without being overpowering, can be shredded, and melts into cheesy strings. Colby, cheddar, Monterey Jack, provolone and gouda are my picks.');
n.add('Panko are a Japanese breadcrumb favoured for the extra-crispy coating it gives crumbed foods, and makes the inside of things like rissoles softer compared to using finer regular breadcrumbs. Find it in the Asian aisle of most large supermarkets. Substitute with &frac23; cup regular breadcrumbs if you can’t find it. A reader also reported gluten-free breadcrumbs worked great!');
n.add('Baking isn’t as good but they are still tasty (thanks to the cheese!). Spray the patties well with olive oil spray and place on 2 large lined trays. Bake at 220&deg;C for 15-18 minutes, flipping halfway. They will be a lighter colour than pictured. The chicken will overcook and dry out if you bake them for too long.');
n.add('Keeps for 3 days in the fridge. Freezes fine but not ideal, I think you will lose juiciness inside (simply because chicken is lean).');

n = new nutrition();
n.energy = '132cal'
n.protein.v = '9g'
n.fat.v = '9g'
n.sfat.v = '3g'
n.chol.v = '49mg'
n.carbs.v = '4g'
n.sugar.v = '1g'
n.fibre.v = '1g'
n.Fe.v = '1mg'
n.Na.v = '274mg'
n.K.v = '237mg'
n.Ca.v = '99mg'
n.vitA.v = '821IU'
n.vitC.v = '3mg'
n.show();



