powershell -NoExit -Command {
	$path = '../recipes/'
	Function meal() {
		<#.SYNOPSIS
		Follows recipe template to add page to the Motherload
		
		Inputs:
			-title: 
				Recipe Title
			-meal:
				Meal tags
			-diet:
				Diet tags
			-hero:
				Hero Ingredients
			-keywords:
				Recipe Keywords
			-style:
				Recipe Style
			-prep:
				Prep Time
			-marinate:
				Marinate Time
			-cook:
				Cooking Time
			-rest:
				Resting Time
			-chill:
				Chilling Time
			-serve:
				Serving Type
			-yield:
				Serving Yield
			-derivative:
				Derivation of Recipe
		#>
		param(
			[Parameter(Mandatory=$true)][string]$title,
			[Parameter(Mandatory=$true)][string[]]$meal, 
			[string[]]$diet, 
			[string[]]$hero, 
			[string[]]$keyword, 
			[string[]]$style,
			[string[]]$prep, 
			[string[]]$marinate, 
			[string[]]$cook, 
			[string[]]$rest,
			[string[]]$chill,
			[Parameter(Mandatory=$true)][float]$yield,
			[string]$serve = "Serves",
			[string[]]$derivative
		)
		$title = recipeLoc $title
		
		$file = new-item "..\recipes\$title\Recipe.js" -force

		$recipe = @('//Version 3.0.0');
		$recipe += "tagMeal = ['$(($meal -join "','"))'];" 
		$recipe += "tagStyle = ['$($style -join "','")'];"
		$recipe += "tagDiet = ['$($diet -join "','")'];"
		$recipe += "tagHero = ['$($hero -join "','")'];"
		$recipe += "tagKeyword = ['$($keyword -join "','")'];"
		$recipe += ''
		$recipe += "{let h = new header(``$title``);"
		$recipe += '	h.add(``);'
		$recipe += '}'
		$recipe += ''
		if ($style -ne ''){
			$recipe += "if(tagStyle[0] != ''){
	let i = new info('Style',tagStyle[0]);
}"
			$recipe += ''
		}
		if ($prep -ne $null){
			$recipe += "{let i = new info('Prep Time','$($prep[0])');}"
			if($prep.length -gt 1){$recipe += splitArray $prep}
			$recipe += ''
		}		
		if ($marinate -ne $null){
			$recipe += "{let i = new info('Marinate Time','$($marinate[0])');}"
			if($marinate.length -gt 1){$recipe += splitArray $marinate}
			$recipe += ''
		}
		if ($cook -ne $null){
			$recipe += "{let i = new info('Cook Time','$($cook[0])');}"
			if($cook.length -gt 1){$recipe += splitArray $cook}
			$recipe += ''
		}
		if ($rest -ne $null){
			$recipe += "{let i = new info('Rest Time','$($rest[0])');}"
			if($rest.length -gt 1){$recipe += splitArray $rest}
			$recipe += ''
		}
		if ($chill -ne $null){
			$recipe += "{let i = new info('Chill Time','$($chill[0])');}"
			$recipe += ''
		}
		if ($yield -ne $null){
			$recipe += "{let s = new serving('Yield', $yield, '$serve');}"
			$recipe += ''
		}
		if ($derivative -ne $null){
			$recipe += "{let i = new info('Derivative',``$($derivative[0])``);}"
			if($derivative.length -gt 1){$recipe += splitArray $derivative}
			$recipe += ''
		}
		$recipe += '{let i = new ingredient();'
		$recipe += "	i.add();"
		$recipe += '}'
		$recipe += ''
		$recipe += '{let m = new method();'
		$recipe += '	m.add(``);'
		$recipe += '}'
		$recipe += ''
		$recipe += '{let n = new notes();'
		$recipe += '	n.add(``);'
		$recipe += '}'
		$recipe += ''
		$recipe += '{let n = new nutrition();'
		$recipe += '	n.show();'
		$recipe += '}'

		$recipe | Set-Content -path $file -encoding utf8
		explorer "..\recipes\$title\"
	}
	
	class recipe {
		[string]$title
		[string]$version
		[string[]]$meal
		[string[]]$style
		[string[]]$diet
		[string[]]$hero
		[string[]]$keyword
		[string[]]$tag
	}
	class List {
		[recipe[]]$recipes
		[string[]]$meal
		[string[]]$style
		[string[]]$diet
		[string[]]$hero
		[string[]]$keyword
	}

	function recipeList{
		$c = @()
		$file = New-Item 'recipelist.js' -f
		$list = [List]::new()
		$location = "..\recipes"
		get-childitem $location | foreach-object {
			$r = [recipe]::new()
			$r.title = $_.basename
			$content = new-object System.Collections.ArrayList
			get-content "$location\$_\Recipe.js" |foreach-object{
				$content.Add($_) | Out-Null
			}
			$r.version = ($content[0] -split ' ')[1]
			
			$r.meal = ((StringBetween $content[1] "['" "']") -split "','")
			$r.tag += $r.meal
			foreach($i in $r.meal){
				if ($list.meal -notcontains $i){
					$list.meal += $i
				}
			}
			
			$r.style = ((StringBetween $content[2] "['" "']") -split "','")
			$r.tag += $r.style
			foreach($i in $r.style){
				if ($list.style -notcontains $i){
					$list.style += $i
				}
			}
			
			$r.diet = ((StringBetween $content[3] "['" "']") -split "','")
			$r.tag += $r.diet
			foreach($i in $r.diet){ 
				if ($list.diet -notcontains $i){
					$list.diet += $i
				}
			}
			
			$r.hero = ((StringBetween $content[4] "['" "']") -split "','")
			$r.tag += $r.hero
			foreach($i in $r.hero){ 
				if ($list.hero -notcontains $i){
					$list.hero += $i
				}
			}

			$r.keyword = ((StringBetween $content[5] "['" "']") -split "','")
			$r.tag += $r.keyword
			foreach($i in $r.keyword){ 
				if ($list.keyword -notcontains $i){
					$list.keyword += $i
				}
			}

			Set-Content -path "$location\$_\Recipe.js" -value $content -encoding utf8 -force
			$c += @"	
list.Add({title:``$($r.title)``,version:'$($r.version)',type:'$($r.meal[0])',
	meal:['$($r.meal -join "','")'], 
	style:['$($r.style -join "','")'], 
	diet:['$($r.diet -join "','")'], 
	hero:['$($r.hero -join "','")'], 
	keyword:['$($r.keyword -join "','")']});
"@
			return $r.title
		}
		$c += @"
list.filterfill(list.meal, ['$($list.meal -join "','")'].sort(), 'meal');
list.filterfill(list.style, ['$($list.style -join "','")'].sort(), 'style');
list.filterfill(list.diet, ['$($list.diet -join "','")'].sort(), 'diet');
list.filterfill(list.hero, ['$($list.hero -join "','")'].sort(), 'hero');
list.filterfill(list.keyword, ['$($list.keyword -join "','")'].sort(), 'keyword');
"@
		Add-Content -path $file -value $c -encoding utf8
	}
	
	function recipeLoc($t){
		if (Test-Path "..\recipes\$t"){
			recipeLoc (read-host 'Recipe Already Exists. Please Rename: ')
		} else {
			return $t
		}
	}
	
	function splitArray(){
		param(
			[Parameter(Mandatory=$true)][string[]]$array,
			[string[]]$a
			)
		foreach ($i in $array[1..($array.length - 1)]){
			$a += "	i.add('" + $i + "');"
		}
		return $a
	}
	
	function StringBetween($s, $b, $c){
		$St = $s.IndexOf($b) + $b.length
		$En = $s.IndexOf($c)
		if ($En -gt $St){
			$t = $s.substring($St, $En - $St)
			if (($t -ne "''") -and ($t -ne '""')){
				return $s.substring($St, $En - $St)
			} else {
				return $null
			}
		}
	}
	
	Function test(){
		start "../Database.html"
	}
}