const recipeData = {"title":"Crispy Chinese Pork Belly","version":"1.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Crispy Chinese Pork Belly`,`Side`,`This is Chinese pork belly, just like you get from the Chinese BBQ meat shops! The best crackling in the world, with the signature bubbles, super crispy and golden. If pricking the skin is too daunting for you, use the Foolproof Easy Method (Note 6)`);

i = new info('Prep Time', '20 min');

 i = new info('Cook Time', '1, ' hr 30 min');

 i = new serving('Yield', 8, 'Serves');

 i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
i.add(1200, 'g pork belly<note-ref>, skin on, note 1');
i.add(1.5, ' tbsp Shaoxing wine<note-ref>, note 2');
i.add(1, ' tsp Chinese five spice powder');
i.add(1, ' tsp white pepper');
i.add(0.5, ' tsp salt');
i.add(1, ' tbsp white vinegar<note-ref>, helps conduct heat evenly');
i.add(200, 'g rock salt<note-ref>, note 3');

m = new method('Prepare:');
m.add('Use an ice pick, sharp metal skewer or another tool to prick tons and tons of holes in the skin. Avoid piercing int o the fat as best you can, and really ensure you do not pierce the flesh.<note-ref> Note 4.');
m.add('Turn the pork belly upside down. Rub the flesh (not skin) with Chinese cooking wine, dribbling it on gradually. Sprinkle over five spice powder, salt and pepper. Rub all over flesh, including sides (not on skin).');
m.add('Turn skin side up and place in a container. Dab skin dry with paper towels. Refrigerate uncovered for 12 hours.<note-ref> Max 24 hrs, min 3 hrs.');

m = new method('Cook:');
m.add('Preheat oven to 180&deg;C (all oven types). Remove pork from fridge. Place onto a large sheet of foil. Fold up sides of foil around the pork to enclose it snugly with a 1.5cm rim above the pork skin (to hold salt in).');
m.add('Transfer pork to baking tray. Dab skin with paper towels. Brush skin with vinegar. Spread rock salt on the skin.<note-ref> The foil edges will stop it from falling down the sides');
m.add('Roast for 60 minutes. Remove pork from oven and transfer onto work surface.');
m.add('Switch to grill/broiler on medium high. Move shelf so it is at least 25cm from the heat source. Fold down foil and scrape all the salt off the top and sides. Return pork only (discard foil) to baking tray. <note-ref> Note 5.');
m.add('Place under grill/broiler for 20 - 25 minutes, rotating tray once, until skin is golden, crispy and puffed.');

m = new method('To Serve:');
m.add('Remove pork onto cutting board. Slice into 1 - 1.5cm thick slices, then into smaller pieces.');
m.add('Serve with ordinary yellow mustard - or Hot English Mustard if you like spicy like me! Not Dijon, just ordinary American or other yellow mustard (yes really!). Sometimes it is served with white sugar on the side too. Add some fresh raw vegetables (I use cucumber and radish).');

n = new notes();
n.add('Try to get pork belly with even thickness, it will make the best evenly cooked crackling. Look for pork belly with lovely ribbons of fat streaking through it.');
n.add('Sub for dry sherry (near perfect) or Mirin (very good sub). If you Can’t consume alcohol, just skip it and add an extra &frac14; tsp salt.');
n.add('Rock Salt is called for because it’s easy to remove and also the salt Doesn’t slip down into the holes which would make the pork too salty.');
n.add('If you pierce the fat too much (a bit is ok) or flesh, then after you remove the salt crust and place it under the grill/broiler,  juices will bubble up onto the skin and prevent the skin from getting crispy. it’s not the end of the world if you have a handful of pricks that went too deep,  you will just get tiny splotches or little strips of crackling that’s not 100% crispy.');
n.add('Ensure the pork isn’t too close to the heat source. that’s the key to an even golden crackling, rather than burnt splotches here and there. The further away it is, the better!');

n.label('Foolproof Easy Method:');
n.add('Use this if pricking is all too hard. Makes super crispy crackling and the same juicy flesh, but without the bubbly crackling. it’s really really good and super easy. ');
n.add('Follow recipe up to and including brushing with vinegar but do not prick skin.');
n.add('Cover skin with rock salt as per recipe, OR use 1 cup cooking/cooking/table salt (enough to cover skin about 3 - 5 mm thick). If you use fine grain salt, make sure the foil is VERY snug around the edges - if salt falls down the sides, it will make the flesh salty.');
n.add('Roast per recipe and scrape off salt.');
n.add('Instead of flicking to grill/broiler, turn the oven up to 240&deg;C. For this method, oven works better to make skin crispy.');
n.add('Place pork on a rack and return to baking tray, roast for a further 30 minutes or until crackling is golden and crispy.');
n.add('Servings - Pork belly is very rich so a 1kg raw piece (shrinks to about 700g) serves 6-8 people as part of a multi course meal or as a starter. I don’t serve pork belly as a main because I find it too rich.');

n = new nutrition();
n.serve = '88g';
n.energy = '339cal';
n.protein.v = '21.9g';
n.fat.v = '32.8g';
n.sfat.v = '10.9g';
n.chol.v = '88mg';
n.Fe.v = '1.1mg';
n.Na.v = '383mg';
n.Ca.v = '12mg';
n.vitA.v = '15IU';
n.vitC.v = '0.6mg';
n.show();



