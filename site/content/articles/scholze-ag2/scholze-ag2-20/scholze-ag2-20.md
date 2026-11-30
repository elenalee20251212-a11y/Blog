---
title: "代数几何 II 20：形式函数"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-20
category: mathematics/algebraic-geometry/scholze-ag2
order: 20
---

# 20. 形式函数

在进入本讲的主题——形式函数理论——之前，需要完成上次的命题 19.8，这还会带来一些额外的理论。

**注 20.1**：设 $i:Z\hookrightarrow X$ 是概形的闭浸入。函子
$$
i_*:\mathcal O_Z\text{-mod}\longrightarrow\mathcal O_X\text{-mod}
$$
不仅有左伴随 $i^*$，也有右伴随 $i^!$。定义
$$
i^!M=\mathcal{H}om_{\mathcal O_X}(i_*\mathcal O_Z,M)，
$$
其截面可以显式写成
$$
i^!M(U)=\left\{m\in M(U)\mathrel{}\middle|\mathrel{}\forall V\subseteq U，\ \forall f\in\ker\bigl(\mathcal O_X(V)\to i_*\mathcal O_Z(V)\bigr)，\ f\cdot m|_V=0\right\}。
$$
对此可以用如下格言概括：

$$
i^!M\subseteq M\text{ is the subsheaf of sections killed by }I=\ker(\mathcal O_X\to i_*\mathcal O_Z).
$$

于是注意到 $\mathcal{E}xt_{\mathcal O_X}^q(i_*\mathcal O_Z,-)$ 正是 $i^!$ 的第 $q$ 个右导出函子，这直接来自定义。由于 $i^!$ 是右伴随，它是左正合的，因此可以取右导出函子。

于是可以将命题 19.8 重新表述如下。

**命题 20.2**：设 $X$ 是域 $k$ 上的光滑射影概形，$r$ 是 $X$ 在 $\mathbb P_k^n$ 中的余维，则
$$
R^qi^!\omega_{\mathbb P_k^n}\simeq
\begin{cases}
\omega_X,&q=r，\\
0,&\text{其他情形}。
\end{cases}
$$

*证明*：命题 19.8 的证明已经给出了这一证明的开头。我们局部地在 $\mathbb P_k^n$ 中的 $\operatorname{Spec}B$ 上工作，并考虑图
```tikz {embedFontCss=true}
\begin{tikzcd}
V(f_1,\ldots,f_r)=\operatorname{Spec}A \arrow[r] \arrow[dr] & \operatorname{Spec}B \arrow[d] \\
& \operatorname{Spec}k
\end{tikzcd}
```
右侧竖直映射是维数为 $n$ 的光滑态射，对角线映射是维数为 $d=\dim X$ 的光滑态射，并且 $f_1,\ldots,f_r$ 在 $B$ 中构成正则序列。通过寻找类似图 19.10 的拉回图，可以得到这个局部情形。

这里，环 $A$ 中的元素 $a_1,\ldots,a_r$ 构成正则序列，是指 $a_1$ 不是 $A$ 的零因子，并且归纳地，$a_i$ 不是 $A/(a_1,\ldots,a_{i-1})$ 的零因子。

现在归纳构造 Koszul 复形 $K(f_1,\ldots,f_r;B)$。这与上一讲的方法不同；上一讲将 Koszul 复形中可能令人困惑的映射隐藏在已经定义的工具——复形映射的锥——中。首先令
$$
K(f_1;B)=C_{f_1}=\operatorname{cone}\bigl(B\xrightarrow{f_1}B\bigr)，
$$
其中把 $B$ 看作集中在零次的复形。然后定义
$$
K(f_1,\ldots,f_r;B)=\operatorname{cone}\bigl(f_r:K(f_1,\ldots,f_{r-1};B)\to K(f_1,\ldots,f_{r-1};B)\bigr)。
$$

例如，当 $r=2$ 时，
$$
K(f_1,f_2;B)=\operatorname{cone}\bigl(f_2:K(f_1;B)\to K(f_1;B)\bigr)=\operatorname{Tot}
\begin{pmatrix}
B&\xrightarrow{f_1}&B\\
\bigg\downarrow f_2&&\bigg\downarrow f_2\\
B&\xrightarrow{f_1}&B
\end{pmatrix}。
$$

由归纳可以很容易地看出，这些复形的所有项都是有限自由 $B$-模。也可以归纳证明
$$
K(f_1,\ldots,f_i;B)\simeq B/(f_1,\ldots,f_i)[0]，
$$
其中 $\simeq$ 表示拟同构。当 $i=1$ 时，复形为
$$
0\longrightarrow B\xrightarrow{f_1}B\longrightarrow0，
$$
它的核为零，而余核是 $B/f_1$，因为 $f_1$ 不是零因子。当 $i>1$ 时，
$$
\begin{aligned}
K(f_1,\ldots,f_i;B)
&=\operatorname{cone}\bigl(f_i:K(f_1,\ldots,f_{i-1};B)\to K(f_1,\ldots,f_{i-1};B)\bigr)\\
&\simeq\operatorname{cone}\bigl(f_i:B/(f_1,\ldots,f_{i-1})[0]\to B/(f_1,\ldots,f_{i-1})[0]\bigr)\\
&\simeq B/(f_1,\ldots,f_i)[0]，
\end{aligned}
$$
因为 $f_i$ 是这个正则序列的一部分。因此 $K(f_1,\ldots,f_r;B)$ 是 $A=B/(f_1,\ldots,f_r)$ 的有限自由分解。

我们想计算
$$
R^qi^!\omega_{\mathbb P_k^n}=\mathcal{E}xt_{\mathcal O_{\mathbb P_k^n}}^q(i_*\mathcal O_X,\omega_{\mathbb P_k^n})，
$$
它局部上由 $\operatorname{Ext}_B^q(A,\omega_B)$ 给出。由命题 18.6，可以用
$$
\operatorname{Hom}_B(K(f_1,\ldots,f_r;B),\omega_B)
$$
计算它。

另一个归纳从
$$
\operatorname{Hom}_B(K(f_1;B),\omega_B)\simeq\omega_B/f_1[-1]
$$
开始，因为取 Hom 会产生 $-1$ 的移位。归纳地，
$$
\begin{aligned}
\operatorname{Hom}_B(K(f_1,\ldots,f_i;B),\omega_B)
&=\operatorname{cone}\bigl(f_i:\operatorname{Hom}_B(K(f_1,\ldots,f_{i-1};B),\omega_B)\to\operatorname{Hom}_B(K(f_1,\ldots,f_{i-1};B),\omega_B)\bigr)[-1]\\
&\simeq\operatorname{cone}\bigl(f_i:\omega_B/(f_1,\ldots,f_{i-1})[-i+1]\to\omega_B/(f_1,\ldots,f_{i-1})[-i+1]\bigr)[-1]\\
&\simeq\omega_B/(f_1,\ldots,f_i)[-i]。
\end{aligned}
$$
由此可见[^校注-20-移位]
$$
\operatorname{Ext}_B^q(A,\omega_B)=
\begin{cases}
\omega_B/(f_1,\ldots,f_r)=\omega_B\otimes_BA,&q=r，\\
0,&q\ne r。
\end{cases}
$$

还需要分析它对 $f_1,\ldots,f_r$ 的依赖，即证明
$$
\operatorname{Ext}_B^r(A,\omega_B)\simeq\omega_B\otimes_BA
$$
是典范同构。选取 $f_1,\ldots,f_r$ 给出 $I/I^2$ 的一个平凡化
$$
I/I^2=\bigoplus_{i=1}^rA\cdot f_i，
$$
其中 $I=\ker(B\to A)$。最后得到的典范同构是
$$
\operatorname{Ext}_B^r(A,\omega_B)\simeq(\omega_B\otimes_BA)\otimes\bigwedge^r(I/I^2)^\vee。
$$
本质上，两个同构中的选择彼此抵消。

当 $r=1$ 时，有
$$
0\longrightarrow f\cdot B=I\longrightarrow B\longrightarrow A\longrightarrow0。\tag{20.3}
$$
这是 $A$ 的有限自由分解。对其施加 $\operatorname{Hom}_B(-,\omega_B)$，得到
$$
0\longrightarrow\omega_B\longrightarrow\omega_B\otimes I^\vee\longrightarrow\operatorname{Ext}_B^1(A,\omega_B)\longrightarrow0。
$$
这与序列 (20.3) 张量 $\omega_B\otimes I^\vee$ 后的序列相同，因此
$$
\operatorname{Ext}_B^1(A,\omega_B)\simeq(\omega_B\otimes_BA)\otimes(I/I^2)^\vee。
$$

回忆有限投射 $A$-模的短正合列
$$
0\longrightarrow I/I^2\longrightarrow\Omega^1_{B/k}\otimes_BA\longrightarrow\Omega^1_{A/k}\longrightarrow0，
$$
例如见命题 5.14。[^校注-20-余切序列]对其取行列式，得到
$$
\omega_B\otimes_BA\simeq\omega_A\otimes\bigwedge^r(I/I^2)。
$$
因此，利用外幂与对偶可交换，
$$
\omega_A\simeq(\omega_B\otimes_BA)\otimes\bigwedge^r(I/I^2)^\vee。
$$
这在局部给出命题；由于我们已经看到这是典范的选择，它唯一地粘合起来。 $\square$

这结束了关于黎曼–洛赫与 Serre 对偶的章节。今天剩下的时间将讨论形式函数；最终它将给出 Zariski 主定理与 Stein 因子分解。

设 $f:X\to Y$ 是诺特概形之间的紧合态射，$\xi$ 是 $X$ 上的相干层。给定 $y\in Y$，一般而言，典范映射
$$
(R^if_*\xi)\otimes_{\mathcal O_Y}k(y)\longrightarrow H^i(X_y,\xi|_{X_y})
$$
不一定是同构。当我们限制到 $y$ 的无穷小邻域时，情形会改善。令 $\mathfrak m_y\subseteq\mathcal O_{Y,y}$ 是极大理想，令
$$
X_n=X\times_Y\operatorname{Spec}(\mathcal O_{Y,y}/\mathfrak m_y^n)。
$$
于是有另一个典范映射
$$
(R^if_*\xi)\otimes_{\mathcal O_Y}\mathcal O_{Y,y}/\mathfrak m_y^n\longrightarrow H^i(X_n,\xi|_{X_n})。
$$

**定理 20.4（形式函数定理）**：由上述映射诱导的逆极限上的典范映射是同构：
$$
(R^if_*\xi)^\wedge_y=\varprojlim_n(R^if_*\xi)\otimes_{\mathcal O_Y}\mathcal O_{Y,y}/\mathfrak m_y^n\longrightarrow\varprojlim_nH^i(X_n,\xi|_{X_n})。
$$

可以把它看作沿着
$$
\{\operatorname{Spec}(\mathcal O_{Y,y}/\mathfrak m_y^n)\}_{n\ge0}\longrightarrow Y
$$
的底变换结果，也就是某种形式概形底变换，或关于 $Y$ 的某种 pro-平坦性结果。我们马上会讨论这种“pro-”语言。

先把这个陈述化归为更容易处理的情形。不妨设 $Y=\operatorname{Spec}A$ 是仿射的，于是
$$
H^i(X,\xi)^\wedge_y:=\varprojlim_nH^i(X,\xi)\otimes_AA_y/\mathfrak m_y^n\simeq\varprojlim_nH^i(X_n,\xi|_{X_n})。
$$
由平坦底变换，可以将 $A$ 换成 $A_y$，因此不妨设 $A$ 是局部环，且 $y\in Y$ 是唯一闭点。此时
$$
H^i(X,\xi)^\wedge_y=\varprojlim_nH^i(X,\xi)\otimes_AA/\mathfrak m_A^n
$$
只是 $\mathfrak m_A$-进完备化。若 $A$ 是诺特环，$I\subseteq A$ 是理想，则 $\widehat A$ 在 $A$ 上平坦（回忆例 2.5），并且对有限生成 $A$-模 $M$，映射
$$
M\otimes_A\widehat A\longrightarrow\widehat M
$$
是同构。因此
$$
H^i(X,\xi)^\wedge_y\simeq H^i(X,\xi)\otimes_A\widehat A。
$$
再次使用平坦底变换，可以假设 $A$ 是完备局部环。于是定理化归为下面的陈述。

**定理 20.5**：设 $A$ 是完备局部诺特环，$f:X\to\operatorname{Spec}A$ 是紧合态射，
$$
X_n=X\times_{\operatorname{Spec}A}\operatorname{Spec}(A/\mathfrak m^n)，
$$
且 $\xi$ 是 $X$ 上的相干层。则典范映射
$$
H^i(X,\xi)\longrightarrow\varprojlim_nH^i(X_n,\xi|_{X_n})
$$
是同构。

事实上还有更强的结论。

**定义 20.6**：设 $\{M_n\}_{n\ge0}$ 和 $\{N_n\}_{n\ge0}$ 是带有序列映射的阿贝尔群列，称为 pro-阿贝尔群。pro-阿贝尔群的映射
$$
\{f_n\}_{n\ge0}:\{M_n\}_{n\ge0}\longrightarrow\{N_n\}_{n\ge0}
$$
就是一列映射 $f_n:M_n\to N_n$，并且与 $\{M_n\}$、$\{N_n\}$ 内部的映射相容。如果 $\{\ker f_n\}_{n\ge0}$ 和 $\{\operatorname{coker}f_n\}_{n\ge0}$ 都是 pro-零的，则称它是 pro-同构。pro-阿贝尔群 $\{K_n\}_{n\ge0}$ 称为 pro-零，如果对每个 $n\ge0$，存在 $m\ge n$，使得
$$
K_m\longrightarrow K_n
$$
为零。

同一定义也适用于 $\mathcal O_X$-模层或 $R$-模；不过在一般阿贝尔范畴中使用这种“pro-”设置之前需要谨慎。若 $\{K_n\}_{n\ge0}$ 是 pro-零，则
$$
\varprojlim_nK_n=0，\qquad\varprojlim_n^1K_n=0。
$$
其中逆极限函子只有左正合性，因此需要考虑其右导出函子；第一个层次记作 $\varprojlim^1$。注意 $\varprojlim_nK_n=0$ 也可以从图表的形式直接看出。

**注 20.7**：定理 20.5 的一个改进是：典范的 pro-映射
$$
\{H^i(X,\xi)/\mathfrak m^n\}_{n\ge0}\longrightarrow\{H^i(X_n,\xi|_{X_n})\}_{n\ge0}
$$
是 pro-同构。

现在可以尝试证明定理 20.5；为此需要下面两个引理。

**引理 20.8**：设 $A$ 是诺特环，$I\subseteq A$ 是理想。将有限生成 $A$-模范畴中的模 $M$ 送到 pro-$A$-模
$$
\{M/I^nM\}_{n\ge0}
$$
的函子是 pro-正合的。也就是说，若有限生成 $A$-模的序列
$$
0\longrightarrow M'\longrightarrow M\longrightarrow M''\longrightarrow0
$$
正合，则 pro-复形
$$
0\longrightarrow\{M'/I^nM'\}_{n\ge0}\longrightarrow\{M/I^nM\}_{n\ge0}\longrightarrow\{M''/I^nM''\}_{n\ge0}\longrightarrow0
$$
的上同调群都是 pro-零的。

现在“$A\to\{A/I^n\}_{n\ge0}$ 是 pro-平坦的”这一说法有了意义。

*证明*：右侧总是正合的，所以只需证明左侧正合。令
$$
K_n=\ker(M'/I^nM'\longrightarrow M/I^nM)=(M'\cap I^nM)/I^nM'。
$$
我们需要证明 $\{K_n\}_{n\ge0}$ 是 pro-零。这是下面引理的推论。

**引理 20.9（Artin–Rees 引理）**：在上述情形中，存在某个整数 $c>0$，使得对所有 $n\ge c$，有
$$
M'\cap I^nM=I^{n-c}(M'\cap I^cM)。
$$

先假设这个结论。则映射
$$
K_{n+c}=(M'\cap I^{n+c}M)/I^{n+c}M'=I^n(M'\cap I^cM)/I^{n+c}M'\longrightarrow K_n=(M'\cap I^nM)/I^nM'
$$
为零，因为
$$
I^n(M'\cap I^cM)\subseteq I^nM'
$$
，而这个子模在 $K_n$ 中被杀掉。因此 $\{K_n\}_{n\ge0}$ 是 pro-零。 $\square$

*引理 20.9 的证明*：考虑
$$
B=A\oplus I\oplus I^2\oplus\cdots。
$$
若 $f_1,\ldots,f_r$ 生成 $I$，则 $B$ 是 $A[X_1,\ldots,X_r]$ 在 $X_i\mapsto f_i$ 下的商，所以 $B$ 是诺特环。令
$$
N=M\oplus IM\oplus I^2M\oplus\cdots，
$$
则 $N$ 是一个 $B$-模，并且由于 $M$ 是有限生成的 $A$-模，$N$ 是有限生成的 $B$-模。考虑
$$
N'=\bigoplus_{n\ge0}(I^nM\cap M')\subseteq N，
$$
它是 $N$ 的一个 $B$-子模。$N'$ 是有限生成的 $B$-模，令 $t_1,\ldots,t_s$ 为其生成元。不妨设每个 $t_i$ 都属于 $I^{n_i}M\cap M'$，即每个 $t_i$ 都是齐次的；这是通过将其分解为齐次分量得到的。令
$$
c=\max n_i。
$$
当 $n\ge c$ 时，任意 $x\in I^nM\cap M'\subseteq N'$ 都可以写成
$$
x=\sum_{j=1}^sh_jt_j，
$$
其中 $h_j\in I^{n-n_j}\subseteq I^{n-c}$。于是
$$
M'\cap I^nM\subseteq I^{n-c}(M'\cap I^cM)。
$$
反向包含关系显然成立。 $\square$

现在可以证明今天的重要定理——定理 20.5。

*定理 20.5 的证明*：假设 $X$ 是射影的（对 $X\to\operatorname{Spec}A$ 仅为紧合态射的情形也可以证明，但本证明需要 $X$ 射影）。于是，不妨通过对闭浸入 $i:X\hookrightarrow\mathbb P_A^N$ 取 $i_*\xi$，令 $X=\mathbb P_A^N$。先验证 $\xi=\mathcal O(-d)$ 且 $d>0$ 的情形。这有三种方法：第一，可以利用命题 13.3 对 $\mathbb P_A^N$ 和 $\mathbb P_{A/\mathfrak m^n}^N$ 上 $\mathcal O(-d)$ 的上同调作显式计算；第二，可以利用第 16 讲的广义底变换结果在最高次数得到
$$
H^i(\mathbb P_A^N,\mathcal O(-d))\otimes_AA/\mathfrak m^n\longrightarrow H^i(\mathbb P_{A/\mathfrak m^n}^N,\mathcal O(-d))
$$
是同构；第三，可以使用 $\mathcal O(-d)$ 的上同调是自由的这一事实，从而得到朴素的底变换结果。无论采用哪种方法，$\xi=\mathcal O(-d)$ 时结论都成立。

现在回到一般的 $\xi$，对上同调的维数作下降归纳。若 $i>N$，则一切都为零，结论成立；因此假设结论对所有 $i'>i$ 成立。利用通常的技巧得到短正合列
$$
0\longrightarrow F\longrightarrow\mathcal O(-d)^r\longrightarrow\xi\longrightarrow0。
$$
令
$$
\xi_n=\xi\otimes_{\mathcal O_X}\mathcal O_{X_n}
$$
，$F_n$ 和 $\mathcal O(-d)^r_n$ 同样定义。于是有 pro-复形
$$
0\longrightarrow\{F_n\}_{n\ge0}\longrightarrow\{\mathcal O(-d)^r_n\}_{n\ge0}\longrightarrow\{\xi_n\}_{n\ge0}\longrightarrow0，
$$
它是 pro-正合的。更具体地，
$$
0\longrightarrow K_n\longrightarrow F_n\longrightarrow\mathcal O(-d)^r_n\longrightarrow\xi_n\longrightarrow0
$$
是正合的，其中 $K_n\to F_n$ 经过某个 $F_n\twoheadrightarrow G_n\hookrightarrow\mathcal O(-d)^r_n$；这只需取 $K_n\to F_n$ 的余核即可。由引理 20.8，对每个 $n$，存在某个 $m$，使得 $K_m\to K_n$ 为零。

现在考察上述正合列对上同调群的影响。下图中为排版简便记 $X=\mathbb P_A^N$：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large,row sep=large]
H^i(X,F) \arrow[r] \arrow[d,"\psi"'] & H^i(X,\mathcal O(-d)^r) \arrow[r] \arrow[dd,"\simeq"'] & H^i(X,\xi) \arrow[r] \arrow[dd,"\varphi"] & H^{i+1}(X,F) \arrow[d,"\simeq"] \\
\varprojlim_n H^i(X_n,F_n) \arrow[d,"\alpha"'] & & & \varprojlim_n H^{i+1}(X_n,F_n) \arrow[d,"\beta"] \\
\varprojlim_n H^i(X_n,G_n) \arrow[r] & \varprojlim_n H^i(X_n,\mathcal O(-d)^r_n) \arrow[r] & \varprojlim_n H^i(X_n,\xi_n) \arrow[r] & \varprojlim_n H^{i+1}(X_n,G_n)
\end{tikzcd}
```
下方一行在满足 Mittag–Leffler 条件时是正合的（见文献 [9] 定义 3.5.5）。上方标为同构的映射来自归纳假设或 $\xi=\mathcal O(-d)$ 的情形；不过在使用五引理之前，还需要稍作处理。

映射 $\alpha$ 和 $\beta$ 是同构，因为唯一可能的障碍项是
$$
\varprojlim_nH^j(X_n,K_n)=0，
$$
而 $\{H^j(X_n,K_n)\}_{n\ge0}$ 是 pro-零的。这里需要 $\{K_n\}_{n\ge0}$ pro-零；仅仅知道 $\varprojlim K_n=0$ 是不够的。这形式上通过一次图表追逐推出 $\varphi$ 是满射。对 $F$ 也使用同样论证，得到 $\psi$ 是满射，于是处于可以应用五引理的正确情形。五引理来自将下方序列向右再延长一项；按照 $\xi=\mathcal O(-d)$ 的计算，该项给出的映射是同构。因此归纳完成。 $\square$

我们没有证明注 20.7 中的 pro-同构，不过这是可以做到的。

[^校注-20-移位]: 校注：原文 Hom 归纳计算的第二个 cone 表达式漏写了上一行已有的 $[-1]$；此处补回，才得到末行的 $[-i]$。

[^校注-20-余切序列]: 校注：原文余切序列的中间项误写 $\Omega^1_{B/A}\otimes_B A$；对于 $k\to B\to A$，该项应为 $\Omega^1_{B/k}\otimes_B A$，此处按余切正合列订正。
