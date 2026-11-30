---
title: "代数几何 II 15：仿射判别与底变换"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-15
category: mathematics/algebraic-geometry/scholze-ag2
order: 15
---

# 15. 仿射判别与底变换

我们希望证明一些关于层上同调的基本定理，具体而言，是 Serre 的仿射概形判别法以及充足线丛的上同调判别法。

**定理 15.1（Serre 仿射判别法）**：设 $X$ 是一个拟紧拟分离概形，则下列条件等价：

1. $X$ 是仿射概形；
2. 对 $X$ 上的每个拟凝聚层 $F$，都有 $H^i(X,F)=0$，对所有 $i>0$ 成立；
3. 对每个理想子层 $I\subseteq\mathcal O_X$，都有 $H^1(X,I)=0$。

*证明*：由定理 12.1，条件 1 蕴含条件 2；条件 2 蕴含条件 3 是显然的。下面证明条件 3 蕴含条件 1。令
$$
A=\Gamma(X,\mathcal O_X)
$$
则有一个态射
$$
g:X\longrightarrow\operatorname{Spec}A
$$
我们断言，存在生成单位理想的有限个元素 $f_1,\ldots,f_n\in A$，使得逆像
$$
g^{-1}(D(f_i))=D_X(f_i)
$$
是仿射的。注意，这一断言特别说明 $g$ 是仿射态射，因而 $X$ 是仿射的。

为了证明断言，取 $X$ 的一个闭点 $x\in X$。存在包含 $x$ 的仿射开邻域 $x\in U\subseteq X$，令 $Z=X\setminus U$。于是有短正合列
$$
0\longrightarrow I_{Z\cup\{x\}}\longrightarrow I_Z\longrightarrow i_*k(x)\longrightarrow0
$$
其中 $i:\{x\}\hookrightarrow X$ 是 $x$ 到 $X$ 的包含。这个短正合列可以直接在茎上检验。相应的上同调长正合列给出
$$
H^0(X,I_Z)\longrightarrow H^0(X,i_*k(x))\longrightarrow H^1(X,I_{Z\cup\{x\}})
$$
由假设，$H^1(X,I_{Z\cup\{x\}})=0$，所以第一个映射是满射。于是可以找到 $f\in H^0(X,I_Z)$，使得 $f$ 在 $k(x)$ 中的取值为 $1$。因此
$$
D_X(f)=D_U(f)\ni x
$$
由于 $f$ 在 $Z$ 上为零，且 $D_U(f)$ 是仿射概形 $U$ 的主开子集，所以 $D_U(f)$ 是仿射的。由 $X$ 的拟紧性，可以取有限个这样的 $f_i\in A$，使得
$$
X=\bigcup_{i=1}^nD_X(f_i)
$$
并且每个 $D_X(f_i)$ 都是仿射的。事实上，只需对闭点完成上述构造；在拟紧拟分离的假设下可以使用闭点。

到这里，我们只能得到 $X\hookrightarrow\operatorname{Spec}A$ 是一个开浸入，即 $X$ 是拟仿射的。还需要证明这些 $f_i$ 生成 $A$。考虑短正合列
$$
0\longrightarrow F\longrightarrow\mathcal O_X^n\xrightarrow{(a_1,\ldots,a_n)\mapsto\sum_i a_if_i}\mathcal O_X\longrightarrow0
$$
其中 $F$ 定义为最后一个映射的核；之所以正合，是因为这些 $D_X(f_i)$ 覆盖 $X$。这给出上同调长正合列中的一段
$$
H^0(X,\mathcal O_X^n)=A^n\xrightarrow{(f_1,\ldots,f_n)}H^0(X,\mathcal O_X)=A\longrightarrow H^1(X,F)
$$
因此，只要证明 $H^1(X,F)=0$，就能得到映射 $A^n\to A$ 的满射性。

令 $F_i=F\cap\mathcal O_X^i$，其中 $\mathcal O_X^i\hookrightarrow\mathcal O_X^n$ 将元素放入前 $i$ 个坐标中。于是得到一个滤过
$$
0=F_0\subseteq F_1\subseteq\cdots\subseteq F_n=F
$$
现在有单射
$$
F_{i+1}/F_i\hookrightarrow\mathcal O_X^{i+1}/\mathcal O_X^i\simeq\mathcal O_X
$$
所以 $F_{i+1}/F_i$ 是一个理想层，依假设其第一上同调群为零。对这些理想层所给出的短正合列作归纳，并使用上同调长正合列，得到 $H^1(X,F)=0$。因而 $f_1,\ldots,f_n$ 生成 $A$，断言得证，进而 $X$ 是仿射的。 $\square$

我们现在已经建立了一些工具，可以继续证明定理。

**定理 15.2**：设 $A$ 是诺特环，$g:X\to\operatorname{Spec}A$ 是一个射影态射，且 $L$ 是 $X$ 上的充足线丛。则对 $X$ 上的每个相干层 $F$，存在某个 $n_0\in\mathbb Z$，使得对所有 $n\ge n_0$ 及 $i>0$，都有
$$
H^i(X,F\otimes L^{\otimes n})=0
$$

这里的充足线丛沿用文献 [7] 定义 25.4 的定义。

**定义 15.3**：设 $X$ 是诺特环 $A$ 上的有限型概形。如果 $X$ 具有充足线丛，则称 $X$ 是拟射影的。这等价于存在一个局部闭浸入
$$
h:X\hookrightarrow\mathbb P_A^n
$$

上述定义中的等价性证明与文献 [7] 定理 25.7 中关于域上概形的证明非常相似。

*定理 15.2 的证明*：取充分大的整数 $m$，以及一个闭浸入
$$
h:X\hookrightarrow\mathbb P_A^N
$$
使得 $L^{\otimes m}=h^*\mathcal O(1)$。不妨设 $m=1$，因为一般的 $L^{\otimes m}$ 情形可以通过归纳得到。于是可设 $L=h^*\mathcal O(1)$，并且有
$$
\begin{aligned}
H^i(X,F\otimes L^{\otimes n})
&=H^i(X,F\otimes h^*\mathcal O(n))\\
&\simeq H^i(\mathbb P_A^N,h_*(F\otimes h^*\mathcal O(n)))\\
&=H^i(\mathbb P_A^N,h_*F\otimes\mathcal O(n))
\end{aligned}
$$
这里可以利用伴随构造典范映射
$$
h_*(F\otimes h^*\mathcal O(n))\longrightarrow h_*F\otimes\mathcal O(n)
$$
并且在茎上检验可知它是同构。不妨令 $X=\mathbb P_A^N$。

现在对 $i$ 作下降归纳。我们要证明：对每个相干层 $F$，存在某个 $n_0$，使得对所有 $n\ge n_0$ 及所有 $i'\ge i$，都有
$$
H^{i'}(\mathbb P_A^N,F(n))=0
$$
其中记 $F(n)=F\otimes\mathcal O(n)$。当 $i=N+1$ 时，由 Čech 复形直接得到
$$
H^{i'}(\mathbb P_A^N,F(n))=0
$$

现在假设结论对 $i+1$ 成立。存在某个 $j$，使得 $F(j)$ 是全局生成的，于是有短正合列
$$
0\longrightarrow G\longrightarrow\mathcal O_{\mathbb P_A^N}^{\,r}\longrightarrow F(j)\longrightarrow0
$$
其中 $G$ 是最后一个映射的核。取某个 $n_0\ge0$，使得对所有 $n\ge n_0$ 及所有 $i'\ge i+1$，都有
$$
H^{i'}(\mathbb P_A^N,G(n))=0
$$
对上述短正合列作扭转，得到
$$
0\longrightarrow G(n)\longrightarrow\mathcal O_{\mathbb P_A^N}^{\,r}(n)\longrightarrow F(j+n)\longrightarrow0
$$
由于 $i'\ge i+1$，上同调长正合列中相应的一段为
$$
H^{i'}(\mathbb P_A^N,\mathcal O_{\mathbb P_A^N}^{\,r}(n))\longrightarrow H^{i'}(\mathbb P_A^N,F(j+n))\longrightarrow H^{i'+1}(\mathbb P_A^N,G(n))
$$
由命题 13.4 的计算，第一项为零；由归纳假设，最后一项也为零。因此
$$
H^{i'}(\mathbb P_A^N,F(j+n))=0
$$
对所有 $n\ge n_0$ 及 $i'\ge i$ 成立，归纳完成。 $\square$

这个定理有一个更强的逆命题，但请注意其中假设发生了变化。

**命题 15.4**：设 $X$ 是拟紧拟分离概形，$L$ 是 $X$ 上的线丛。假设对每个拟凝聚层 $F$，都存在某个 $n>0$，使得
$$
H^1(X,F\otimes L^{\otimes n})=0
$$
那么 $L$ 是充足线丛。

*证明*：我们将证明，$X$ 可以被形如 $D(s)$ 的仿射开子集覆盖，其中 $s\in\Gamma(X,L^{\otimes n})$，且 $n>0$。这正是文献 [7] 定义 25.4 中的条件。取 $X$ 的一个闭点 $x$；由于 $X$ 拟紧拟分离，这样的闭点存在。再取一个仿射开邻域 $x\in U\subseteq X$，令 $Z=X\setminus U$。记 $i:\{x\}\hookrightarrow X$ 为包含，则有短正合列
$$
0\longrightarrow I_{Z\cup\{x\}}\longrightarrow I_Z\longrightarrow i_*k(x)\longrightarrow0
$$

适当选取 $n$ 后，有交换图
```tikz {embedFontCss=true}
\begin{tikzcd}
H^0(X,I_Z\otimes L^{\otimes n}) \arrow[r] \arrow[d,hook] & H^0(X,i_*k(x)\otimes L^{\otimes n}) \arrow[r] \arrow[d,"\simeq"] & H^1(X,I_{Z\cup\{x\}}\otimes L^{\otimes n}) \\
H^0(X,L^{\otimes n}) \arrow[r] & k(x)
\end{tikzcd}
```
其中左边的竖直映射是单射。由于最右端为零，可以找到 $s\in H^0(X,L^{\otimes n})$，使得 $s$ 在 $Z$ 上为零，且 $s$ 在 $x$ 上不为零。这意味着
$$
x\in D_X(s)=D_U(s)
$$
而根据文献 [7] 引理 26.2，后者是仿射的。因此这些开集覆盖 $X$，$L$ 是充足线丛。 $\square$

正如命题的陈述之前所暗示的，这通常并不是充足线丛的等价定义。如果 $X$ 不是射影概形，那么 $L$ 可以是充足线丛，但对某些 $n>0$ 仍可能有
$$
H^n(X,F\otimes L^{\otimes m})\ne0
$$

**例 15.5**：如果 $X$ 是拟仿射概形，那么 $L=\mathcal O_X$ 是充足线丛。如果对所有 $n>0$ 都有
$$
H^1(X,F\otimes L^{\otimes n})=H^1(X,F)=0
$$
那么定理 15.1 将说明 $X$ 是仿射的。我们知道拟仿射但非仿射概形的具体例子，例如
$$
X=\mathbb A_k^2\setminus\{(0,0)\}
$$
在这个例子中，$H^1(X,\mathcal O_X)\ne0$，这与习题 10.1 密切相关。

现在转向一个稍有不同、但与学期初所作一些评论相联系的想法。回忆，如果 $f:X\to Y$ 是概形的拟紧拟分离态射，且 $F$ 是 $X$ 上的拟凝聚层，那么由命题 14.3，$R^if_*F$ 都是拟凝聚层。有时我们把概形态射 $f:X\to Y$ 看作概形族 $X_y$ 的参数化，其中对每个 $y\in Y$，$X_y$ 都是一个定义在 $\operatorname{Spec}k(y)$ 上的概形。若记 $g_y:X_y\to X$，那么可以提出自然问题：

$$
R^if_*F\quad\text{与}\quad H^i(X_y,g_y^*F)\quad\text{之间有什么关系？}
$$

我们也可以将问题稍作抽象。设 $f:X\to Y$ 是拟紧拟分离态射，$g:Y'\to Y$ 是任意态射，则有如下拉回图：
```tikz {embedFontCss=true}
\begin{tikzcd}
X' \arrow[r,"g'"] \arrow[d,"f'"'] & X \arrow[d,"f"] \\
Y' \arrow[r,"g"'] & Y
\end{tikzcd}
```
给定 $X$ 上的拟凝聚层 $F$，我们可以考察 $g^*R^if_*F$ 与 $R^if'_*g'^*F$，并研究它们之间的关系。

**构造 15.6**：我们将构造一个关于 $F$ 自然的映射
$$
g^*R^if_*F\longrightarrow R^if'_*g'^*F
$$
称为底变换映射。先令 $i=0$，以说明构造的思路。我们希望构造一个属于下列 Hom 集的元素：
$$
\operatorname{Hom}(g^*f_*F,f'_*g'^*F)\simeq\operatorname{Hom}(f_*F,g_*f'_*g'^*F)=\operatorname{Hom}(f_*F,f_*g'_*g'^*F)
$$
这里使用了显然的同一性
$$
g_*f'_*g'^*=(g\circ f')_*g'^*=(f\circ g')_*g'^*=f_*g'_*g'^*
$$
考虑自然映射
$$
F\longrightarrow g'_*g'^*F
$$
它是 $g'^*F\to g'^*F$ 的恒等映射在伴随下对应的映射。对其施加 $f_*$，就得到 $i=0$ 时的自然底变换映射。

对于一般的 $i$，需要使用谱序列的边缘映射。一般地，对于拓扑空间的态射 $f:X\to Y$ 和 $g:Y\to Z$，有自然的边缘映射
$$
R^ig_*f_*F\longrightarrow R^i(gf)_*F\longrightarrow g_*R^if_*F
$$
它们来自谱序列
$$
E_2^{p,q}=R^pg_*R^qf_*F\Longrightarrow R^{p+q}(g\circ f)_*F
$$
根据谱序列收敛的定义，有嵌入
$$
E_\infty^{p,0}\hookrightarrow R^p(g\circ f)_*F
$$
由 $E_\infty$ 页的定义，$E_\infty^{p,0}$ 是 $R^pg_*f_*F$ 除以各种微分的像所得的商。因此得到自然的第一条边缘映射
$$
R^pg_*f_*F\longrightarrow R^p(g\circ f)_*F
$$
对偶地，$E_\infty^{0,q}$ 是 $g_*R^qf_*F$ 中各种微分的核所形成的子模，而由收敛性的定义，$R^q(g\circ f)_*F$ 满射到 $E_\infty^{0,q}$。合成这两个映射得到第二条边缘映射
$$
R^q(g\circ f)_*F\longrightarrow g_*R^qf_*F
$$

再次考虑 $\operatorname{Hom}(g^*R^if_*F,R^if'_*g'^*F)$ 中的自然映射。先从伴随给出的映射 $F\to g'_*g'^*F$ 出发，对其施加 $R^if_*$，得到
$$
R^if_*F\longrightarrow R^if_*g'_*g'^*F
$$
将这个映射与第一条边缘映射复合，再识别 $R^i(fg')_*$ 与 $R^i(gf')_*$，最后与第二条边缘映射复合，就得到
$$
R^if_*F\longrightarrow g_*R^if'_*g'^*F
$$
再由伴随，即得到所需对象之间的自然映射
$$
g^*R^if_*F\longrightarrow R^if'_*g'^*F
$$

底变换映射的这些定义相当抽象。在下面定理的证明概要中，我们将使用另一种、但等价的底变换映射描述。证明这两种描述相同，需要进行极其庞大的图表追逐；鉴于上述定义，这也正是所应预期的。知道这个定义是自然的，并且有一个写下来的具体描述，是很有帮助的。

**定理 15.7（平坦底变换）**：设 $f:X\to Y$ 是概形的拟紧拟分离态射，且 $g:Y'\to Y$ 是平坦态射。对 $X$ 上的每个拟凝聚层 $F$，底变换映射
$$
g^*R^if_*F\longrightarrow R^if'_*g'^*F
$$
都是同构。

**例 15.8**：设 $X$ 是域 $k$ 上的拟紧拟分离概形，$k'$ 是 $k$ 的域扩张，$g$ 是平坦态射 $\operatorname{Spec}k'\to\operatorname{Spec}k$。令
$$
g':X'=X\times_{\operatorname{Spec}k}\operatorname{Spec}k'\longrightarrow X
$$
则对 $X$ 上任意拟凝聚层 $F$，有
$$
H^i(X,F)\otimes_k k'\simeq H^i(X',g'^*F)
$$

*定理 15.7 的证明*：这个结论局部于 $Y'$，所以不妨设 $Y'=\operatorname{Spec}A'$ 和 $Y=\operatorname{Spec}A$ 都是仿射概形，从而 $A'$ 是平坦的 $A$-代数。我们需要证明
$$
H^i(X',g'^*F)\simeq H^i(X,F)\otimes_AA'
$$
证明与上次在命题 14.3 的证明中所作的证明相同：当 $h\in A$ 时，先在分离情形证明
$$
H^q(f^{-1}(D(h)))=H^q(X,F)[h^{-1}]
$$
再使用从 Čech 上同调到层上同调的谱序列完成一般情形。这里我们只重复分离情形的证明，因此设 $X$ 是分离的。

于是可以写成
$$
X=\bigcup_{i=1}^nU_i
$$
其中 $U_i$ 是一族仿射开集，并且对所有非空的 $J\subseteq I=\{1,\ldots,n\}$，交集
$$
U_J=\bigcap_{j\in J}U_j
$$
都是仿射的。我们可以用 Čech 复形 $\check C^\bullet(\{U_i\},F)$ 计算 $H^q(X,F)$；其第 $k$ 项为
$$
\bigoplus_{J\subseteq I,\,|J|=k+1}F(U_J)
$$
同样，
$$
X'=\bigcup_{i=1}^nU_i'，\qquad U_i'=U_i\times_{\operatorname{Spec}A}\operatorname{Spec}A'
$$
也是由仿射开集组成的覆盖。因此，$H^q(X',g'^*F)$ 由 $\check C^\bullet(\{U_i'\},g'^*F)$ 计算，其第 $k$ 项为
$$
\bigoplus_{J\subseteq I,\,|J|=k+1}(g'^*F)(U_J')
$$

注意到
$$
(g'^*F)(U_J')=F(U_J)\otimes_AA'
$$
确实，若 $F|_{U_J}=\widetilde M$，其中 $M=F(U_J)$ 是 $B_J=\Gamma(U_J,\mathcal O_{U_J})$-模，令
$$
B_J'=\Gamma(U_J',\mathcal O_{U_J'})=B_J\otimes_AA'
$$
则
$$
g'^*F|_{U_J'}=\widetilde{M\otimes_{B_J}B_J'}=\widetilde{M\otimes_AA'}
$$
因此
$$
(g'^*F)(U_J')=F(U_J)\otimes_AA'
$$
这说明整个 Čech 复形只是经过底变换：
$$
\check C^\bullet(\{U_i'\},g'^*F)=\check C^\bullet(\{U_i\},F)\otimes_AA'
$$
由于 $A'$ 是平坦的 $A$-代数，函子 $-\otimes_AA'$ 是正合的，于是取上同调得到
$$
H^i(X',g'^*F)\simeq H^i(X,F)\otimes_AA'
$$
这就是所要证明的结论。 $\square$
