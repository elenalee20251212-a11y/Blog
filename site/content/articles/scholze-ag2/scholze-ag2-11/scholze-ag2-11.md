---
title: "代数几何 II 11：同调代数 III（导出范畴）"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-11
category: mathematics/algebraic-geometry/scholze-ag2
order: 11
---

# 11. 同调代数 III（导出范畴）

上次我们关注整体截面函子的导出函子，因为它们给出层上同调。今天考察另一个我们已经使用了八个月的左正合函子，并对它取导出。这样做会把我们带入两个兔子洞：一个是导出范畴，另一个是谱序列。

设 $f:(Y,\mathcal O_Y)\to(X,\mathcal O_X)$ 是带环空间的映射。我们有左正合函子
$$
f_*:\mathcal O_Y\text{-mod}\longrightarrow \mathcal O_X\text{-mod}，
$$
即直接像函子；并且由习题 7.2 知道，定义域范畴有足够多的内射对象。

**定义 11.1**：定义高阶直接像函子 $R^if_*$ 为 $f_*$ 的第 $i$ 个导出函子（$i\geq0$）。

这是一个完全可接受的形式定义，下面的引理使它更具体。

**引理 11.2**：对任意 $\mathcal O_Y$-模 $\mathcal N$，$R^if_*\mathcal N$ 是预层 $U\longmapsto H^i\bigl(f^{-1}(U),\mathcal N|_{f^{-1}(U)}\bigr)$ 的层化。

稍后我们将在代数几何的情形证明：如果 $f$ 是概形的 qcqs 映射，$\mathcal N$ 拟凝聚且 $U$ 仿射，则 $R^if_*\mathcal N(U)=H^i\bigl(f^{-1}(U),\mathcal N|_{f^{-1}(U)}\bigr)$（见命题 14.3）。

*证明*：先取 $\mathcal N$ 的内射分解 $0\longrightarrow\mathcal N\longrightarrow\mathcal J^0\longrightarrow\mathcal J^1\longrightarrow\cdots$，并注意对任意开集 $V\subseteq Y$，限制后仍是内射分解；这将在习题 7.3(ii) 中证明。然后考察如下交换图：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large,row sep=large]
\mathcal O_Y\text{-mod} \arrow[r] \arrow[drr,"R^if_*"'] \arrow[drrr,bend right=25,"{H^i(f^{-1}(U),-)}"'] & K^+(\operatorname{Inj}(\mathcal O_Y\text{-mod})) \arrow[r,"f_*"] \arrow[rr,bend left=25,"{\Gamma(f^{-1}(U),-)}"] & K^+(\mathcal O_X\text{-mod}) \arrow[r,"{\Gamma(U,-)}"] \arrow[d,"\mathcal H^i"] & K^+(\mathcal O_X(U)\text{-mod}) \arrow[d,"H^i"] \\
& & \mathcal O_X\text{-mod} & \mathcal O_X(U)\text{-mod}
\end{tikzcd}
```
上图中我们写了 $\mathcal H^i$ 和 $H^i$，它们形式上是同一个函子，即在阿贝尔范畴中取上同调；不过我们希望强调 $\mathcal H^i$ 是一个层。证明由下面的引理完成。 $\square$

**引理 11.3**：设 $A^\bullet\in K(\mathcal O_X\text{-mod})$。则第 $i$ 个上同调层 $\mathcal H^i(A^\bullet)\in\mathcal O_X\text{-mod}$ 是预层 $U\longmapsto H^i(A^\bullet(U))\in\mathcal O_X(U)\text{-mod}$ 的层化。

这个引理的证明本质上只是展开所有定义，例如层的余核是如何定义的。

*证明*：设 $A^\bullet\in K(\mathcal O_X\text{-mod})$，即
$$
A^\bullet=\cdots\longrightarrow A^{i-1}\xrightarrow{d^{i-1}}A^i\xrightarrow{d^i}A^{i+1}\longrightarrow\cdots，
$$
其中每个微分 $d^i$ 和每个 $A^i$ 都属于 $\mathcal O_X$-模范畴。定义上同调层 $\mathcal H^i(A^\bullet)$ 为 $d^i$ 的核模去 $d^{i-1}$ 的像，也就是
$$
\operatorname{coker}\bigl(A^{i-1}\xrightarrow{d^{i-1}}\ker(d^i)\bigr)。
$$
于是 $\mathcal H^i(A^\bullet)$ 是预层
$$
U\longmapsto\operatorname{coker}\bigl(A^{i-1}(U)\xrightarrow{d^{i-1}(U)}\ker(d^i)(U)\bigr)=H^i(A^\bullet(U))
$$
的层化，因为层的余核必须取层化。$\square$

现在作一个非常自然的考察，它将占据本讲剩余部分。考虑带环空间的交换图：
```tikz {embedFontCss=true}
\begin{tikzcd}
(Z,\mathcal O_Z) \arrow[r,"g"] \arrow[dr,"f\circ g"'] & (Y,\mathcal O_Y) \arrow[d,"f"] \\
& (X,\mathcal O_X)
\end{tikzcd}
```
于是作为从 $\mathcal O_Z$-模到 $\mathcal O_X$-模的函子，有
$$
(f\circ g)_*=f_*\circ g_*。
$$
自然的问题是：

$(f\circ g)_*=f_*\circ g_*$ 是否蕴含 $R^i(f\circ g)_*=R^if_*\circ R^ig_*$？

答案是否定的，但这个想法仍有许多可以挽救之处。暂时假设 $X,Y,Z$ 的所有结构层都是常值层 $\mathbb Z$，这样这些结构层上的模就是阿贝尔群层。此时 $f_*$ 有一个正合左伴随 $f^*=f^{-1}$，所以它保持内射对象。这里用到了：若加性函子 $F:\mathcal A\to\mathcal B$ 有正合左伴随 $G$，且 $I$ 是 $\mathcal A$ 中的内射对象，则
$$
\operatorname{Hom}_{\mathcal B}(-,F(I))\simeq\operatorname{Hom}_{\mathcal A}(G(-),I)
$$
是正合的，故 $F(I)$ 内射。

在这种情形下有如下交换图，但虚线函子不一定存在以使图交换：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large,row sep=large]
K^+(\operatorname{Inj}(\mathcal O_Z\text{-mod})) \arrow[r,"g_*"] \arrow[rr,bend left=25,"(f\circ g)_*=f_*\circ g_*"] \arrow[dr,"R^ig_*"'] \arrow[drr,bend right=25,"R^i(f\circ g)_*"'] & K^+(\operatorname{Inj}(\mathcal O_Y\text{-mod})) \arrow[r,"f_*"] \arrow[d,"\mathcal H^i"] & K^+(\operatorname{Inj}(\mathcal O_X\text{-mod})) \arrow[d,"\mathcal H^i"] \\
& \mathcal O_Y\text{-mod} \arrow[r,dashed,"?"] & \mathcal O_X\text{-mod}
\end{tikzcd}
```

**备注 11.4**：如果 $f_*$ 是正合的，则
$$
R^i(f\circ g)_*=f_*\circ R^ig_*，
$$
因为此时虚线函子可以取为 $f_*$，而 $f_*$ 与上同调相容。一般而言，我们需要考虑另一类导出函子。

**定义 11.5**：设 $\mathcal A$ 是阿贝尔范畴。$C(\mathcal A)$ 中的映射
$$
f:X^\bullet\longrightarrow Y^\bullet
$$
称为拟同构，如果对所有 $i\in\mathbb Z$，$H^i(f)$ 都是同构。定义 $\mathcal A$ 的导出范畴为
$$
D(\mathcal A):=C(\mathcal A)[\text{quasi-isomorphisms}^{-1}],
$$
即在拟同构类处局部化，将所有拟同构都取逆。显然有函子 $C(\mathcal A)\to D(\mathcal A)$（局部化函子），它本质满，并且经过 $K(\mathcal A)$ 因子分解，产生唯一的因子化函子
$$
K(\mathcal A)\longrightarrow D(\mathcal A)。
$$

建议读者阅读文献 [9] 第 10 章或文献 [8] 的 Tag 05QI。

**定理 11.6**：如果 $\mathcal A$ 有足够多的内射对象，则函子
$$
K^+(\operatorname{Inj}(\mathcal A))\longrightarrow D(\mathcal A)
$$
是全忠实的，其本质像为 $D^+(\mathcal A)$，即 $D(\mathcal A)$ 中满足对充分负的 $i$ 有 $H^i(X)=0$ 的对象所成的满子范畴。

这个定理的证明并不比定理 10.4 的证明困难多少，而范畴等价
$$
D^+(\mathcal A)\longrightarrow K^+(\operatorname{Inj}(\mathcal A))
$$
类似于取内射分解。

**定义 11.7**：设 $F:\mathcal B\to\mathcal A$ 是阿贝尔范畴之间的左正合函子，且 $\mathcal B$ 有足够多的内射对象。$F$ 的（总体）导出函子
$$
RF:D^+(\mathcal B)\longrightarrow D^+(\mathcal A)
$$
定义为复合
$$
D^+(\mathcal B)\xleftarrow{\sim}K^+(\operatorname{Inj}(\mathcal B))\xrightarrow{F}K^+(\mathcal A)\longrightarrow D^+(\mathcal A)，
$$
其中第一个函子是定理 11.6 中函子的逆，最后一个函子是使典范局部化函子 $C^+(\mathcal A)\to D^+(\mathcal A)$ 因子分解的唯一函子。

**备注 11.8**：可以通过复合恢复单个导出函子
$$
\mathcal B\longrightarrow D^+(\mathcal B)\xrightarrow{RF}D^+(\mathcal A)\xrightarrow{H^i}\mathcal A，
$$
即 $R^iF$。还要注意，如果 $F$ 恰好保持内射对象，则不需要这些导出范畴的构造，因为下图交换：
```tikz {embedFontCss=true}
\begin{tikzcd}
K^+(\operatorname{Inj}(\mathcal B)) \arrow[r,"F"] \arrow[d,"\cong"] & K^+(\operatorname{Inj}(\mathcal A)) \arrow[d,"\cong"] \\
D^+(\mathcal B) \arrow[r,"RF"'] & D^+(\mathcal A)
\end{tikzcd}
```
因此 $RF$ 是 $F$ 不保持内射对象时的推广。

现在再次提出如下问题。给定两个左正合函子
$$
\mathcal C\xrightarrow{G}\mathcal B\xrightarrow{F}\mathcal A，
$$
下图是否交换？
```tikz {embedFontCss=true}
\begin{tikzcd}
D^+(\mathcal C) \arrow[r,"RG"] \arrow[dr,"R(F\circ G)"'] & D^+(\mathcal B) \arrow[d,"RF"] \\
& D^+(\mathcal A)
\end{tikzcd}
```
这就是图 (11.9)。在几乎所有实际情形中它都会交换，但一般而言并不交换。

**命题 11.10**：假设 $G$ 保持内射对象，则
$$
R(F\circ G)=RF\circ RG，
$$
即图 (11.9) 交换。

*证明*：由于 $G$ 保持内射对象，下图交换：
```tikz {embedFontCss=true}
\begin{tikzcd}
K^+(\operatorname{Inj}(\mathcal C)) \arrow[r,"G"] \arrow[rr,bend left=25,"F\circ G"] \arrow[d,"\cong"] & K^+(\operatorname{Inj}(\mathcal B)) \arrow[r,"F"] \arrow[d,"\cong"] & K^+(\mathcal A) \arrow[d] \\
D^+(\mathcal C) \arrow[r,"RG"'] \arrow[rr,bend right=25,"R(F\circ G)"'] & D^+(\mathcal B) \arrow[r,"RF"'] & D^+(\mathcal A)
\end{tikzcd}
```
这正是所需结论。$\square$

我们可以稍微推广这一点，这正如 Grothendieck 在著名的 Tôhoku 论文 [4] 中所做的。

**命题 11.11**：假设 $G$ 把内射对象送到 $F$-无环对象，即对所有 $\mathcal C$ 中的内射对象 $Z$，以及所有 $i>0$，有
$$
(R^iF)(G(Z))=0。
$$
则
$$
R(F\circ G)=RF\circ RG。
$$

注意，这个条件是必要的。设 $Z\in\mathcal C$ 是内射对象，则
$$
R^i(F\circ G)(Z)=0,\qquad R^iG(Z)=0\quad(i>0)，
$$
因为二者都是导出函子，而 $Z$ 是内射对象。因此 $RG(Z)=G(Z)[0]$。这里，$X[i]$ 表示阿贝尔范畴 $\mathcal A$ 中的对象 $X$ 所对应的复形：只有一个非零项 $X$，集中在次数 $-i$。

这就蕴含对所有 $i>0$ 有
$$
R^iF(G(Z))=0。
$$

*证明梗概*：令 $\mathcal B'\subseteq\mathcal B$ 为 $F$-无环对象所成的满子范畴，则下图交换：
```tikz {embedFontCss=true}
\begin{tikzcd}
K^+(\mathcal B') \arrow[r,"F"] \arrow[d] & K^+(\mathcal A) \arrow[d] \\
D^+(\mathcal B) \arrow[r,"RF"'] & D^+(\mathcal A)
\end{tikzcd}
```
这是因为导出函子不仅可以通过内射分解计算，也可以通过无环分解计算。对于集中在一个次数的 $\mathcal B'$ 中的复形，这由无环性的定义清楚；一般情形通过某个大的正合列归纳得到。

于是有交换图
```tikz {embedFontCss=true}
\begin{tikzcd}
K^+(\operatorname{Inj}(\mathcal C)) \arrow[r,"G"] \arrow[rr,bend left=25,"F\circ G"] \arrow[d,"\cong"] & K^+(\mathcal B') \arrow[r,"F"] \arrow[d,"\cong"] & K^+(\mathcal A) \arrow[d] \\
D^+(\mathcal C) \arrow[r,"RG"'] \arrow[rr,bend right=25,"R(F\circ G)"'] & D^+(\mathcal B) \arrow[r,"RF"'] & D^+(\mathcal A)
\end{tikzcd}
```
这就完成证明。$\square$

现在把这些抽象内容带回带环空间和导出直接像的世界。

**推论 11.12**：设
$$
g:(Z,\mathcal O_Z)\longrightarrow(Y,\mathcal O_Y),\qquad f:(Y,\mathcal O_Y)\longrightarrow(X,\mathcal O_X)
$$
是带环空间的映射，则从 $D^+(\mathcal O_Z\text{-mod})$ 到 $D^+(\mathcal O_X\text{-mod})$ 的函子满足
$$
R(f\circ g)_*=Rf_*\circ Rg_*。
$$

*证明*：需要证明，如果 ${\mathcal M}$ 是内射 $\mathcal O_Z$-模，则 $g_*{\mathcal M}$ 是 $f_*$-无环的。由引理 10.10，${\mathcal M}$ 是松层，很容易检查 $g_*{\mathcal M}$ 也是松层。显然，对 $Y$ 中的每个开集 $V$，$g_*{\mathcal M}|_V$ 仍是松层，因此 $g_*{\mathcal M}|_V$ 是 $\Gamma(V,-)$-无环的；于是对所有开集 $V\subseteq Y$ 和所有 $i>0$，有
$$
H^i(V,g_*{\mathcal M})=0。
$$
利用引理 11.2，得到
$$
R^if_*(g_*{\mathcal M})=0。
$$
故命题 11.11 适用。$\square$

在某种意义下，这没有回答最初关于 $R^i(f\circ g)_*$、$R^if_*$ 和 $R^ig_*$ 的问题。我们考察几种情形，试图在陈述一般结果之前对这些函子作一些结论。

**情形 0**：如果 $f_*$ 正合，则由备注 11.4 已知
$$
R^i(f\circ g)_*=f_*\circ R^ig_*。
$$

**情形 1**：设 ${\mathcal M}$ 是一个 $\mathcal O_Z$-模，并且 $g_*$-无环，即对所有 $i>0$，$R^ig_*{\mathcal M}=0$。则声称
$$
R^i(f\circ g)_*{\mathcal M}=R^if_*(g_*{\mathcal M})。
$$
事实上，$Rg_*{\mathcal M}=g_*{\mathcal M}[0]$，因而
$$
\begin{aligned}
R^i(f\circ g)_*{\mathcal M}&=H^i(R(f\circ g)_*{\mathcal M})\\
&=H^i(Rf_*\circ Rg_*{\mathcal M})\\
&=H^i(Rf_*(g_*{\mathcal M}[0]))\\
&=R^if_*(g_*{\mathcal M})。
\end{aligned}
$$

**情形 2**：最后，设 ${\mathcal M}$ 是一个 $\mathcal O_Z$-模，并且对所有 $i>1$ 有 $R^ig_*{\mathcal M}=0$。则有长正合列
$$
\cdots\longrightarrow R^if_*(g_*{\mathcal M})\longrightarrow R^i(f\circ g)_*{\mathcal M}\longrightarrow R^{i-1}f_*(R^1g_*{\mathcal M})\xrightarrow{\delta}R^{i+1}f_*(g_*{\mathcal M})\longrightarrow\cdots。
\tag{11.13}
$$

为了理解这一点，考虑 $Rg_*{\mathcal M}$。它由集中在次数 0 和 1 的复形
$$
{\mathcal N}^0\xrightarrow{d}{\mathcal N}^1
$$
表示，其中 $\ker(d)=g_*{\mathcal M}$，$\operatorname{coker}(d)=R^1g_*{\mathcal M}$。这给出如下复形的短正合列：
```tikz {embedFontCss=true}
\begin{tikzcd}
0 \arrow[r] & g_*{\mathcal M} \arrow[r] \arrow[d] & {\mathcal N}^0 \arrow[r] \arrow[d] & {\mathcal N}^0/g_*{\mathcal M} \arrow[r] \arrow[d] & 0 \\
0 \arrow[r] & 0 \arrow[r] & {\mathcal N}^1 \arrow[r] & {\mathcal N}^1 \arrow[r] & 0
\end{tikzcd}
```
复形 ${\mathcal N}^0/g_*{\mathcal M}\to {\mathcal N}^1$ 通过显然的映射与 $R^1g_*{\mathcal M}[-1]$ 拟同构。应用 $Rf_*$ 后，这仍是一个“短正合列”（在三角范畴语言中，这意味着一个正合三角），于是对上同调 $\mathcal H^i$ 得到长正合列
$$
\begin{aligned}
\cdots&\longrightarrow H^i(Rf_*(g_*{\mathcal M}[0]))\longrightarrow H^i(Rf_*({\mathcal N}^\bullet))\\
&\longrightarrow H^i(Rf_*(R^1g_*{\mathcal M}[-1]))\xrightarrow{\delta}H^{i+1}(Rf_*(g_*{\mathcal M}[0]))\longrightarrow\cdots。
\end{aligned}
$$
作出如下识别：
$$
H^i(Rf_*(g_*{\mathcal M}[0]))\simeq R^if_*(g_*{\mathcal M})，
$$
$$
H^i(Rf_*(R^1g_*{\mathcal M}[-1]))\simeq R^{i-1}f_*(R^1g_*{\mathcal M})，
$$
以及
$$
H^i(Rf_*({\mathcal N}^\bullet))\simeq H^i(Rf_*(Rg_*{\mathcal M}))\simeq R^i(f\circ g)_*{\mathcal M}，
$$
就直接得到序列 (11.13)。

一般而言，$Rg_*{\mathcal M}$ 带有一个滤过，其分次片是 $R^ig_*{\mathcal M}[-i]$；这是一个只有第 $i$ 个上同调层非零且该层恰好为 $R^ig_*{\mathcal M}$ 的复形。滤过类似于许多短正合列，而短正合列会在上同调上诱导许多长正合列，于是得到谱序列。

我们的谱序列有一个由两个非负整数 $p,q$ 索引的 $E_2$ 页，看起来是
$$
E_2^{p,q}=R^pf_*(R^qg_*{\mathcal M})。
$$
该谱序列的 $E_2$ 页带有微分
$$
d_2:E_2^{p,q}\longrightarrow E_2^{p+2,q-1}，
$$
称为微分，因为任意两个连续复合都为零。事实证明，这些 $d_2$-微分正是序列 (11.13) 中 $\delta$ 的推广。既然有微分，就可以取上同调，并定义 $E_3$ 页：
$$
E_3^{p,q}=\frac{\ker(d_2:E_2^{p,q}\to E_2^{p+2,q-1})}{\operatorname{im}(d_2:E_2^{p-2,q+1}\to E_2^{p,q})}。
$$

原书此处分母印为 $\operatorname{coker}(d_2)$；按照上同调的定义，分母应为 $\operatorname{im}(d_2)$，这里已作改正。
再次有微分
$$
d_3:E_3^{p,q}\longrightarrow E_3^{p+3,q-2}，
$$
这个过程继续得到 $E_4$ 页。一般地，以显然的方式定义谱序列的 $E_r$ 页。

这是一个第一象限谱序列。由于当 $r$ 增大时这些微分的跨度也增大，最终当 $r>p,q$ 时，元素 $E_r^{p,q}$ 不会再被非零微分击中，也不会再接收非零微分。因此在这种情况下，对所有 $k\geq r$，都有
$$
E_r^{p,q}\simeq E_k^{p,q}。
$$
在这个位置稳定时，定义
$$
E_\infty^{p,q}=E_r^{p,q}。
$$
所有这些信息归结为下面的定理；它同样在命题 11.11 的一般性下成立。

**定理 11.14**：层 $R^i(f\circ g)_*{\mathcal M}$ 带有一个递减滤过
$$
F^pR^i(f\circ g)_*{\mathcal M}\subseteq R^i(f\circ g)_*{\mathcal M}，
$$
满足 $F^0=R^i(f\circ g)_*{\mathcal M}$ 且 $F^{i+1}=0$，其相关分次满足
$$
\operatorname{gr}^pR^i(f\circ g)_*{\mathcal M}=E_\infty^{p,i-p}
$$
，其中 $E_\infty$ 来自上述谱序列。用谱序列的通常语言，可以写成
$$
E_2^{p,q}=R^pf_*(R^qg_*{\mathcal M})\Longrightarrow R^{p+q}(f\circ g)_*{\mathcal M}。
$$

原书的滤过条件写作 $F^{-1}=R^i(f\circ g)_*{\mathcal M}$、$F^i=0$。这里按第一象限谱序列的递减滤过约定订正为 $F^0=R^i(f\circ g)_*{\mathcal M}$、$F^{i+1}=0$，从而保留可能非零的 $E_\infty^{i,0}$。

回到上面的情形 2，看看是否得到同样的结论。由于 $R^qg_*{\mathcal M}=0$（$q>1$），谱序列如下；横轴是 $p$ 轴，纵轴是 $q$ 轴：
```tikz {embedFontCss=true}
\begin{tikzcd}[row sep=0pt,column sep=0pt,cells={nodes={minimum width=3em,minimum height=3em,inner sep=2pt}}]
2 & \phantom{E_2^{0,1}} & |[fill=black!20]| \phantom{E_2^{1,1}} & \phantom{E_2^{2,1}} & |[fill=black!20]| \phantom{E_2^{3,1}} \\
1 & |[fill=black!20]| E_2^{0,1} \arrow[drr] & E_2^{1,1} \arrow[drr] & |[fill=black!20]| E_2^{2,1} & E_2^{3,1} \\
0 & E_2^{0,0} & |[fill=black!20]| E_2^{1,0} & E_2^{2,0} & |[fill=black!20]| E_2^{3,0} \\
& 0 & 1 & 2 & 3
\end{tikzcd}
```
对所有 $q>1$，都有 $E_2^{p,q}=0$，因此整个谱序列中唯一可能的微分是所标出的 $d_2$-微分。由于次数原因，谱序列在 $E_3$ 页稳定，于是
$$
E_\infty^{p,q}=E_3^{p,q}=\begin{cases}
\ker(d_2),&q=1，\\
\operatorname{coker}(d_2),&q=0，\\
0,&\text{otherwise}.
\end{cases}
$$

展开每一项（例如 $E_\infty$ 页与 $R^i(f\circ g)_*{\mathcal M}$ 的相关分次的识别），得到短正合列
$$
0\longrightarrow\operatorname{coker}\bigl(f_*(R^1g_*{\mathcal M})\to R^2f_*(g_*{\mathcal M})\bigr)\longrightarrow R^2(f\circ g)_*{\mathcal M}\longrightarrow\ker\bigl(R^1f_*(R^1g_*{\mathcal M})\to R^3f_*(g_*{\mathcal M})\bigr)\longrightarrow0，
$$
以及其他一族类似的短正合列；它们组成情形 2 的序列 (11.13) 所给出的长正合列。
