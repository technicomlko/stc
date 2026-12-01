//Calculation for Gold ETF IntraDay.
function goldetfintracalculation()
{
	const brokeragePrice = parseFloat(document.getElementById('brokeragePrice').value);
	const qty=parseFloat(document.getElementById('quantity').value);
	const buyPrice=parseFloat(document.getElementById('buyPrice').value);
	const sellPrice=parseFloat(document.getElementById('sellPrice').value);

//Buy Side Calculations.    
	const buybrokerageperunit=((buyPrice*brokeragePrice)/100) < 0.02 ? 0.02 : ((buyPrice*brokeragePrice)/100);
	const buynetrateperunit=(buyPrice+buybrokerageperunit);
	const buynettotal=(qty*buynetrateperunit);
	const buybrokerageamount=(qty*buybrokerageperunit);	
	const buydeliverytransaction=(qty*buyPrice);
	const buysecuritiestransactiontax=(buydeliverytransaction*0)/100;
	const buytransactioncharges=(buydeliverytransaction*0.0030699)/100;	
	const buysebiturnover=(buydeliverytransaction*0.0001)/100;
	const buytaxablevalueofsupply=(buybrokerageamount+buytransactioncharges+buysebiturnover);
	const buysidecgst=(buytaxablevalueofsupply*9)/100;
	const buysidesgst=(buytaxablevalueofsupply*9)/100;
	const buystampduty=Math.round((buydeliverytransaction*0.003)/100);
	const buysideipft=(buydeliverytransaction*0.0000001)/100;

//Net Amount Payable by Client
	const netamountpayablebyclient=(buynettotal+(buysecuritiestransactiontax+buysidecgst+buysidesgst+buytransactioncharges+buysebiturnover+buystampduty+buysideipft));

//Sell Side Calculations.    
	const sellbrokerageperunit=((sellPrice*brokeragePrice)/100) < 0.02 ? 0.02 : ((sellPrice*brokeragePrice)/100);
	const sellnetrateperunit=(sellPrice-sellbrokerageperunit);
	const sellnettotal=(qty*sellnetrateperunit);
	const sellbrokerageamount=(qty*sellbrokerageperunit);	
	const selldeliverytransaction=(qty*sellPrice);
	const sellsecuritiestransactiontax=(selldeliverytransaction*0)/100;
	const selltransactioncharges=(selldeliverytransaction*0.0030699)/100;
	const sellsebiturnover=(selldeliverytransaction*0.0001)/100;
	const selltaxablevalueofsupply=(sellbrokerageamount+selltransactioncharges+sellsebiturnover);
	const sellsidecgst=(selltaxablevalueofsupply*9)/100;
	const sellsidesgst=(selltaxablevalueofsupply*9)/100;
	const sellstampduty=Math.round((selldeliverytransaction*0)/100);
	const sellsideipft=(selldeliverytransaction*0.0000001)/100;

//Net Amount Recievable by Client
	const netamountrecievablebyclient=(sellnettotal-(sellsecuritiestransactiontax+sellsidecgst+sellsidesgst+selltransactioncharges+sellsebiturnover+sellstampduty+sellsideipft));

//Combined Buy and Sell Calculations.    
	const brokerageperunit=(buybrokerageperunit+sellbrokerageperunit);
	const netrateperunit=(buynetrateperunit+sellnetrateperunit);
	const nettotal=(buynettotal-sellnettotal);
	const brokerageamount=(buybrokerageamount+sellbrokerageamount);	
	const deliverytransaction=(buydeliverytransaction+selldeliverytransaction);
	const securitiestransactiontax=((((buydeliverytransaction+selldeliverytransaction)/2)*0)/100);
	const transactioncharges=(buytransactioncharges+selltransactioncharges);
	const sebiturnover=(buysebiturnover+sellsebiturnover);
	const taxablevalueofsupply=(buytaxablevalueofsupply+selltaxablevalueofsupply);
	const cgst=(taxablevalueofsupply*9)/100;
	const sgst=(taxablevalueofsupply*9)/100;
	const stampduty=(buystampduty+sellstampduty);
	const ipft=(buysideipft+sellsideipft);    

//Buy and Sell Combined Calculations Display.
	document.getElementById('brokperunit').textContent=brokerageperunit.toFixed(4);
	document.getElementById('netrate').textContent=netrateperunit.toFixed(4);
	document.getElementById('total').textContent=nettotal.toFixed(2);
	document.getElementById('brokamount').textContent=brokerageamount.toFixed(4);
	document.getElementById('taxvalue').textContent=taxablevalueofsupply.toFixed(2);
	document.getElementById('deltra').textContent=deliverytransaction.toFixed(2);
	document.getElementById('stt').textContent=securitiestransactiontax.toFixed(2);
	document.getElementById('cgst').textContent=cgst.toFixed(2);
	document.getElementById('sgst').textContent=sgst.toFixed(2);
	document.getElementById('exchangetra').textContent=transactioncharges.toFixed(2);
	document.getElementById('sebi').textContent=sebiturnover.toFixed(2);
	document.getElementById('stamp').textContent=stampduty.toFixed(2);
	document.getElementById('ipft').textContent=ipft.toFixed(2);

	document.getElementById('netamountpay').textContent=netamountpayablebyclient.toFixed(2);
	document.getElementById('netamountrecieve').textContent=netamountrecievablebyclient.toFixed(2);

// Profit and Loss Calculations.
    const profitloss=(netamountrecievablebyclient-netamountpayablebyclient);
	const profitlosspercent=(profitloss/netamountpayablebyclient)*100;

//Profit and Loss Calculations Display.
    document.getElementById('pandlvalue').textContent=profitloss.toFixed(2);
	document.getElementById('pandlpercent').textContent=profitlosspercent.toFixed(2);
}

//Calculation for Gold ETF Delivery.
function goldetfdelcalculation()
{
	const brokeragePrice = parseFloat(document.getElementById('brokeragePrice').value);
	const qty=parseFloat(document.getElementById('quantity').value);
	const buyPrice=parseFloat(document.getElementById('buyPrice').value);
	const sellPrice=parseFloat(document.getElementById('sellPrice').value);

//Buy Side Calculations.
	const buybrokerageperunit=(buyPrice*brokeragePrice)/100;
	const buynetrateperunit=(buyPrice+buybrokerageperunit);
	const buynettotal=(qty*buynetrateperunit);
	const buybrokerageamount=(qty*buybrokerageperunit);	
	const buydeliverytransaction=(qty*buyPrice);
	const buysecuritiestransactiontax=(buydeliverytransaction*0)/100;
	const buytransactioncharges=(buydeliverytransaction*0.0030699)/100;	
	const buysebiturnover=(buydeliverytransaction*0.0001)/100;
	const buytaxablevalueofsupply=(buybrokerageamount+buytransactioncharges+buysebiturnover);
	const buysidecgst=(buytaxablevalueofsupply*9)/100;
	const buysidesgst=(buytaxablevalueofsupply*9)/100;
	const buystampduty=Math.round((buydeliverytransaction*0.015)/100);
	const buysideipft=(buydeliverytransaction*0.0000001)/100;

//Net Amount Payable by Client
	const netamountpayablebyclient=(buynettotal+(buysecuritiestransactiontax+buysidecgst+buysidesgst+buytransactioncharges+buysebiturnover+buystampduty+buysideipft));

//Buy Side Calculations Display.
	document.getElementById('buybrokperunit').textContent=buybrokerageperunit.toFixed(4);
	document.getElementById('buynetrate').textContent=buynetrateperunit.toFixed(4);
	document.getElementById('buytotal').textContent=buynettotal.toFixed(2);
	document.getElementById('buybrokamount').textContent=buybrokerageamount.toFixed(4);
	document.getElementById('buytaxvalue').textContent=buytaxablevalueofsupply.toFixed(2);
	document.getElementById('buydeltra').textContent=buydeliverytransaction.toFixed(2);
	document.getElementById('buystt').textContent=buysecuritiestransactiontax.toFixed(2);
	document.getElementById('buycgst').textContent=buysidecgst.toFixed(2);
	document.getElementById('buysgst').textContent=buysidesgst.toFixed(2);
	document.getElementById('buyexchangetra').textContent=buytransactioncharges.toFixed(2);
	document.getElementById('buysebi').textContent=buysebiturnover.toFixed(2);
	document.getElementById('buystamp').textContent=buystampduty.toFixed(2);
	document.getElementById('buyipft').textContent=buysideipft.toFixed(2);

	document.getElementById('netamountpay').textContent=netamountpayablebyclient.toFixed(2);

//Sell Side Calculations.
	const sellbrokerageperunit=(sellPrice*brokeragePrice)/100;
	const sellnetrateperunit=(sellPrice-sellbrokerageperunit);
	const sellnettotal=(qty*sellnetrateperunit);
	const sellbrokerageamount=(qty*sellbrokerageperunit);	
	const selldeliverytransaction=(qty*sellPrice);
	const sellsecuritiestransactiontax=(selldeliverytransaction*0)/100;
	const selltransactioncharges=(selldeliverytransaction*0.0030699)/100;
	const sellsebiturnover=(selldeliverytransaction*0.0001)/100;
	const selltaxablevalueofsupply=(sellbrokerageamount+selltransactioncharges+sellsebiturnover);
	const sellsidecgst=(selltaxablevalueofsupply*9)/100;
	const sellsidesgst=(selltaxablevalueofsupply*9)/100;
	const sellstampduty=Math.round((selldeliverytransaction*0)/100);
	const sellsideipft=(selldeliverytransaction*0.0000001)/100;

//Net Amount Recievable by Client
	const netamountrecievablebyclient=(sellnettotal-(sellsecuritiestransactiontax+sellsidecgst+sellsidesgst+selltransactioncharges+sellsebiturnover+sellstampduty+sellsideipft));

//Sell Side Calculations Display.
	document.getElementById('sellbrokperunit').textContent=sellbrokerageperunit.toFixed(4);
	document.getElementById('sellnetrate').textContent=sellnetrateperunit.toFixed(4);
	document.getElementById('selltotal').textContent=sellnettotal.toFixed(2);
	document.getElementById('sellbrokamount').textContent=sellbrokerageamount.toFixed(4);
	document.getElementById('selltaxvalue').textContent=selltaxablevalueofsupply.toFixed(2);
	document.getElementById('selldeltra').textContent=selldeliverytransaction.toFixed(2);
	document.getElementById('sellstt').textContent=sellsecuritiestransactiontax.toFixed(2);
	document.getElementById('sellcgst').textContent=sellsidecgst.toFixed(2);
	document.getElementById('sellsgst').textContent=sellsidesgst.toFixed(2);
	document.getElementById('sellexchangetra').textContent=selltransactioncharges.toFixed(2);
	document.getElementById('sellsebi').textContent=sellsebiturnover.toFixed(2);
	document.getElementById('sellstamp').textContent=sellstampduty.toFixed(2);
	document.getElementById('sellipft').textContent=sellsideipft.toFixed(2);

	document.getElementById('netamountrecieve').textContent=netamountrecievablebyclient.toFixed(2);

// Profit and Loss Calculations.
    const profitloss=(netamountrecievablebyclient-netamountpayablebyclient);
	const profitlosspercent=(profitloss/netamountpayablebyclient)*100;

//Profit and Loss Calculations Display.
    document.getElementById('pandlvalue').textContent=profitloss.toFixed(2);
	document.getElementById('pandlpercent').textContent=profitlosspercent.toFixed(2);
}

//Calculation for Equity ETF IntraDay.
function equityetfintracalculation()
{
	const brokeragePrice = parseFloat(document.getElementById('brokeragePrice').value);
	const qty=parseFloat(document.getElementById('quantity').value);
	const buyPrice=parseFloat(document.getElementById('buyPrice').value);
	const sellPrice=parseFloat(document.getElementById('sellPrice').value);

//Buy Side Calculations.    
	const buybrokerageperunit=((buyPrice*brokeragePrice)/100) < 0.02 ? 0.02 : ((buyPrice*brokeragePrice)/100);
	const buynetrateperunit=(buyPrice+buybrokerageperunit);
	const buynettotal=(qty*buynetrateperunit);
	const buybrokerageamount=(qty*buybrokerageperunit);	
	const buydeliverytransaction=(qty*buyPrice);
	const buysecuritiestransactiontax=(buydeliverytransaction*0)/100;
	const buytransactioncharges=(buydeliverytransaction*0.0030699)/100;	
	const buysebiturnover=(buydeliverytransaction*0.0001)/100;
	const buytaxablevalueofsupply=(buybrokerageamount+buytransactioncharges+buysebiturnover);
	const buysidecgst=(buytaxablevalueofsupply*9)/100;
	const buysidesgst=(buytaxablevalueofsupply*9)/100;
	const buystampduty=Math.round((buydeliverytransaction*0.003)/100);
	const buysideipft=(buydeliverytransaction*0.0000001)/100;

//Net Amount Payable by Client
	const netamountpayablebyclient=(buynettotal+(buysecuritiestransactiontax+buysidecgst+buysidesgst+buytransactioncharges+buysebiturnover+buystampduty+buysideipft));

//Sell Side Calculations.    
	const sellbrokerageperunit=((sellPrice*brokeragePrice)/100) < 0.02 ? 0.02 : ((sellPrice*brokeragePrice)/100);
	const sellnetrateperunit=(sellPrice-sellbrokerageperunit);
	const sellnettotal=(qty*sellnetrateperunit);
	const sellbrokerageamount=(qty*sellbrokerageperunit);	
	const selldeliverytransaction=(qty*sellPrice);
	const sellsecuritiestransactiontax=(selldeliverytransaction*0.025)/100;
	const selltransactioncharges=(selldeliverytransaction*0.0030699)/100;
	const sellsebiturnover=(selldeliverytransaction*0.0001)/100;
	const selltaxablevalueofsupply=(sellbrokerageamount+selltransactioncharges+sellsebiturnover);
	const sellsidecgst=(selltaxablevalueofsupply*9)/100;
	const sellsidesgst=(selltaxablevalueofsupply*9)/100;
	const sellstampduty=Math.round((selldeliverytransaction*0)/100);
	const sellsideipft=(selldeliverytransaction*0.0000001)/100;

//Net Amount Recievable by Client
	const netamountrecievablebyclient=(sellnettotal-(sellsecuritiestransactiontax+sellsidecgst+sellsidesgst+selltransactioncharges+sellsebiturnover+sellstampduty+sellsideipft));

//Combined Buy and Sell Calculations.    
	const brokerageperunit=(buybrokerageperunit+sellbrokerageperunit);
	const netrateperunit=(buynetrateperunit+sellnetrateperunit);
	const nettotal=(buynettotal-sellnettotal);
	const brokerageamount=(buybrokerageamount+sellbrokerageamount);	
	const deliverytransaction=(buydeliverytransaction+selldeliverytransaction);
	const securitiestransactiontax=((((buydeliverytransaction+selldeliverytransaction)/2)*0.025)/100);
	const transactioncharges=(buytransactioncharges+selltransactioncharges);
	const sebiturnover=(buysebiturnover+sellsebiturnover);
	const taxablevalueofsupply=(buytaxablevalueofsupply+selltaxablevalueofsupply);
	const cgst=(taxablevalueofsupply*9)/100;
	const sgst=(taxablevalueofsupply*9)/100;
	const stampduty=(buystampduty+sellstampduty);
	const ipft=(buysideipft+sellsideipft);    

//Buy and Sell Combined Calculations Display.
	document.getElementById('brokperunit').textContent=brokerageperunit.toFixed(4);
	document.getElementById('netrate').textContent=netrateperunit.toFixed(4);
	document.getElementById('total').textContent=nettotal.toFixed(2);
	document.getElementById('brokamount').textContent=brokerageamount.toFixed(4);
	document.getElementById('taxvalue').textContent=taxablevalueofsupply.toFixed(2);
	document.getElementById('deltra').textContent=deliverytransaction.toFixed(2);
	document.getElementById('stt').textContent=securitiestransactiontax.toFixed(2);
	document.getElementById('cgst').textContent=cgst.toFixed(2);
	document.getElementById('sgst').textContent=sgst.toFixed(2);
	document.getElementById('exchangetra').textContent=transactioncharges.toFixed(2);
	document.getElementById('sebi').textContent=sebiturnover.toFixed(2);
	document.getElementById('stamp').textContent=stampduty.toFixed(2);
	document.getElementById('ipft').textContent=ipft.toFixed(2);

    document.getElementById('netamountpay').textContent=netamountpayablebyclient.toFixed(2);
	document.getElementById('netamountrecieve').textContent=netamountrecievablebyclient.toFixed(2);

// Profit and Loss Calculations.
    const profitloss=(netamountrecievablebyclient-netamountpayablebyclient);
	const profitlosspercent=(profitloss/netamountpayablebyclient)*100;

//Profit and Loss Calculations Display.
        document.getElementById('pandlvalue').textContent=profitloss.toFixed(2);
	document.getElementById('pandlpercent').textContent=profitlosspercent.toFixed(2);
}

//Calculation for Equity ETF Delivery.
function equityetfdelcalculation()
{
	const brokeragePrice = parseFloat(document.getElementById('brokeragePrice').value);
	const qty=parseFloat(document.getElementById('quantity').value);
	const buyPrice=parseFloat(document.getElementById('buyPrice').value);
	const sellPrice=parseFloat(document.getElementById('sellPrice').value);

//Buy Side Calculations.
	const buybrokerageperunit=(buyPrice*brokeragePrice)/100;
	const buynetrateperunit=(buyPrice+buybrokerageperunit);
	const buynettotal=(qty*buynetrateperunit);
	const buybrokerageamount=(qty*buybrokerageperunit);	
	const buydeliverytransaction=(qty*buyPrice);
	const buysecuritiestransactiontax=(buydeliverytransaction*0)/100;
	const buytransactioncharges=(buydeliverytransaction*0.0030699)/100;	
	const buysebiturnover=(buydeliverytransaction*0.0001)/100;
	const buytaxablevalueofsupply=(buybrokerageamount+buytransactioncharges+buysebiturnover);
	const buysidecgst=(buytaxablevalueofsupply*9)/100;
	const buysidesgst=(buytaxablevalueofsupply*9)/100;
	const buystampduty=Math.round((buydeliverytransaction*0.015)/100);
	const buysideipft=(buydeliverytransaction*0.0000001)/100;

//Net Amount Payable by Client
	const netamountpayablebyclient=(buynettotal+(buysecuritiestransactiontax+buysidecgst+buysidesgst+buytransactioncharges+buysebiturnover+buystampduty+buysideipft));

//Buy Side Calculations Display.
	document.getElementById('buybrokperunit').textContent=buybrokerageperunit.toFixed(4);
	document.getElementById('buynetrate').textContent=buynetrateperunit.toFixed(4);
	document.getElementById('buytotal').textContent=buynettotal.toFixed(2);
	document.getElementById('buybrokamount').textContent=buybrokerageamount.toFixed(4);
	document.getElementById('buytaxvalue').textContent=buytaxablevalueofsupply.toFixed(2);
	document.getElementById('buydeltra').textContent=buydeliverytransaction.toFixed(2);
	document.getElementById('buystt').textContent=buysecuritiestransactiontax.toFixed(2);
	document.getElementById('buycgst').textContent=buysidecgst.toFixed(2);
	document.getElementById('buysgst').textContent=buysidesgst.toFixed(2);
	document.getElementById('buyexchangetra').textContent=buytransactioncharges.toFixed(2);
	document.getElementById('buysebi').textContent=buysebiturnover.toFixed(2);
	document.getElementById('buystamp').textContent=buystampduty.toFixed(2);
	document.getElementById('buyipft').textContent=buysideipft.toFixed(2);

	document.getElementById('netamountpay').textContent=netamountpayablebyclient.toFixed(2);

//Sell Side Calculations.
	const sellbrokerageperunit=(sellPrice*brokeragePrice)/100;
	const sellnetrateperunit=(sellPrice-sellbrokerageperunit);
	const sellnettotal=(qty*sellnetrateperunit);
	const sellbrokerageamount=(qty*sellbrokerageperunit);	
	const selldeliverytransaction=(qty*sellPrice);
	const sellsecuritiestransactiontax=(selldeliverytransaction*0.001)/100;
	const selltransactioncharges=(selldeliverytransaction*0.0030699)/100;
	const sellsebiturnover=(selldeliverytransaction*0.0001)/100;
	const selltaxablevalueofsupply=(sellbrokerageamount+selltransactioncharges+sellsebiturnover);
	const sellsidecgst=(selltaxablevalueofsupply*9)/100;
	const sellsidesgst=(selltaxablevalueofsupply*9)/100;
	const sellstampduty=Math.round((selldeliverytransaction*0)/100);
	const sellsideipft=(selldeliverytransaction*0.0000001)/100;

//Net Amount Recievable by Client
	const netamountrecievablebyclient=(sellnettotal-(sellsecuritiestransactiontax+sellsidecgst+sellsidesgst+selltransactioncharges+sellsebiturnover+sellstampduty+sellsideipft));

//Sell Side Calculations Display.
	document.getElementById('sellbrokperunit').textContent=sellbrokerageperunit.toFixed(4);
	document.getElementById('sellnetrate').textContent=sellnetrateperunit.toFixed(4);
	document.getElementById('selltotal').textContent=sellnettotal.toFixed(2);
	document.getElementById('sellbrokamount').textContent=sellbrokerageamount.toFixed(4);
	document.getElementById('selltaxvalue').textContent=selltaxablevalueofsupply.toFixed(2);
	document.getElementById('selldeltra').textContent=selldeliverytransaction.toFixed(2);
	document.getElementById('sellstt').textContent=sellsecuritiestransactiontax.toFixed(2);
	document.getElementById('sellcgst').textContent=sellsidecgst.toFixed(2);
	document.getElementById('sellsgst').textContent=sellsidesgst.toFixed(2);
	document.getElementById('sellexchangetra').textContent=selltransactioncharges.toFixed(2);
	document.getElementById('sellsebi').textContent=sellsebiturnover.toFixed(2);
	document.getElementById('sellstamp').textContent=sellstampduty.toFixed(2);
	document.getElementById('sellipft').textContent=sellsideipft.toFixed(2);

	document.getElementById('netamountrecieve').textContent=netamountrecievablebyclient.toFixed(2);

// Profit and Loss Calculations.
    const profitloss=(netamountrecievablebyclient-netamountpayablebyclient);
	const profitlosspercent=(profitloss/netamountpayablebyclient)*100;

//Profit and Loss Calculations Display.
        document.getElementById('pandlvalue').textContent=profitloss.toFixed(2);
	document.getElementById('pandlpercent').textContent=profitlosspercent.toFixed(2);
}