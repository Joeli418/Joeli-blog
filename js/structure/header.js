
var path = window.location.pathname;
var page = path.split("/").pop();

document.write("<header>")

document.write("<img src= '/images/sig_tab_logo.png' class='navlogo' height=100px width=100px boarder=3px>")
document.write("<nav>")
document.write("    <ul>")
document.write("        <li><a href='index.html'><button class='btn2'>Home</button></a></li>")
document.write("        <li><a onclick='toggle_extension1()'><button class='btn2' id='aboutbtn'>About</button></a></li>")
document.write("        <li><a href='games.html'><button class='btn2'>Games</button></a></li>")
document.write("        <li><a onclick='toggle_extension2()'><button class='btn2' id='otherbtn'>Others</button></a></li>")
document.write("    </ul>")
document.write("</nav>")

document.write("<xheader id='ext1'>")
document.write("    <nav>")
document.write("        <ul>")
if (page == "about.html") {
    document.write("            <li><a onclick='domain_chance()'><button class='btn6' id='aboutbtn2'>About</button></a></li>")
    
}
else {
    document.write("            <li><a href='about.html'><button class='abtn' id='aboutbtn2' >About</button></a></li>")
}
document.write("            <li><a href='/html/about/projects.html'><button class='btn6' id='craftbtn'>Projects</button></a></li>")
document.write("            <li><a href='/html/about/music.html'><button class='btn6' id='musicbtn'>Music</button></a></li>")
document.write("            <li><a href='/html/about/friends.html'><button class='btn6' id='friendsbtn'>Friends</button></a></li>")
document.write("            <li><a href='/html/about/menu.html'><button class='btn6' id='foodbtn'>Food</button></a></li>")
document.write("            <li><a href='/html/about/gifts.html'><button class='btn6' id='tradebtn'>Gifts</button></a></li>")
document.write("        </ul>")
document.write("    </nav>")	
document.write("</xheader>")

document.write("<xheader id='ext2'>")
document.write("    <nav>")
document.write("        <ul>")
document.write("            <li><a><button class='abtn' id='otherbtn2' >Others</button></a></li>")
document.write("            <li><a href='/html/others/contact.html'><button class='btn6' id='contactbtn'>Contact</button></a></li>")
document.write("            <li><a href='/html/others/reference.html'><button class='btn6' id='referencebtn'>Ref</button></a></li>")
document.write("        </ul>")
document.write("    </nav>")	
document.write("</xheader>")

document.write("</header>")

document.write("<div class='sidenav'  id='sidenav'>")
document.write("<a class='closebtn' onclick='closesidenav()'>&times;</a>")
document.write("<a href='index.html'>Home</a>")
if (page == "about.html") {
    document.write("<a onclick='domain_chance()'><div id = 'sabout2'>About</div></a>")    
}
else {
    document.write("<a href='about.html'>About</a>")
}


document.write("<a href='/html/about/projects.html'>Projects</a>")
document.write("<a href='/html/about/music.html'>Music</a>")
document.write("<a href='/html/about/friends.html'>Friends</a>")
document.write("<a href='/html/about/menu.html'>Food</a>")
document.write("<a href='/html/about/gifts.html'>Gift</a>")
document.write("<a href='games.html'>Games</a>")
document.write("<a href='/html/others/contact.html'>Contact</a>")
document.write("<a href='/html/others/reference.html'>Reference</a>")

document.write("</div>")

document.write("<span class='sidenavlogo margpad' onclick='opensidenav()'>&#9776;</span>")
