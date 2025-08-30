i=0
setInterval(nxt,5000);
function nxt()
{
    p=document.getElementById("slide");
    a=["https://images.squarespace-cdn.com/content/v1/624b503d84c2ba7dc187a92a/1649102915974-L5VILS5L5YMODXTVM519/kimem-jacky-bicolor-waist-trousers-navy-black_0374-v1-FINAL-copy.jpg?format=1000w","https://images.squarespace-cdn.com/content/v1/624b503d84c2ba7dc187a92a/1649102915518-M77C3POWQPXXO63QKUZ9/ulihu-charcoal-silk-linen-tunic_0326-v1-FINAL-copy.jpg?format=1000w"];
    p.src=a[i]
    i++;
    if(i==a.length)
    {
        i=0;
    }
    }
   

