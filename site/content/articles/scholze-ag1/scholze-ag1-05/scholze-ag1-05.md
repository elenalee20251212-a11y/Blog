---
title: "代数几何 I 5：一般层理论"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-05
category: mathematics/algebraic-geometry/scholze-ag1
order: 5
---

# 5. 一般层理论（2016-11-03）

**定义 5.1**：设 $X$ 是一个拓扑空间，$\mathcal C$ 是一个范畴（例如集合、阿贝尔群、环等），$\mathcal F$ 与 $\mathcal G$ 是 $X$ 上的预层。预层的一个态射 $\varphi:\mathcal F\to\mathcal G$ 是一族（在 $\mathcal C$ 中的）态射

$$
\varphi_U:\mathcal F(U)\longrightarrow\mathcal G(U)
$$

对每个 $U\in\operatorname{Ouv}(X)$ 给出，并且对于 $X$ 中的开集包含 $U\subseteq V$，都有如下交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
\mathcal F(V) \arrow[r,"\varphi_V"] \arrow[d,"\operatorname{res}^{V}_{U}"'] & \mathcal G(V) \arrow[d,"\operatorname{res}^{V}_{U}"] \\
\mathcal F(U) \arrow[r,"\varphi_U"'] & \mathcal G(U)
\end{tikzcd}
```

如果 $\mathcal F$ 与 $\mathcal G$ 是层，则层的一个态射就是底层预层的一个态射。由于我们把预层定义为函子 $\operatorname{Ouv}(X)\to\mathcal C$，也可以把预层的态射定义为函子的自然变换。$X$ 上的层范畴满忠实地嵌入 $X$ 上的预层范畴。

接下来定义一个工具，以便局部地研究层与预层。

**定义 5.2**：设 $X$ 是一个带有预层 $\mathcal F$ 的拓扑空间，$x\in X$。称 $\mathcal F$ 在 $x$ 处的茎为

$$
\mathcal F_x:=\mathop{\operatorname{colim}}_{U\ni x,\,U\in\operatorname{Ouv}(X)}\mathcal F(U)。
$$

**备注 5.3**：上面的余极限取自一个滤过指标集，因此也可以写成

$$
\mathcal F_x\cong\left\{(U,s)\mathrel{\Big|}x\in U\in\operatorname{Ouv}(X),\ s\in\mathcal F(U)\right\}/\sim，
$$

其中 $(U,s)\sim(U',s')$ 当且仅当存在 $V\in\operatorname{Ouv}(X)$，满足 $x\in V\subseteq U\cap U'$ 且

$$
s|_V=s'|_V。
$$

用 $(U,s)$ 表示茎中的等价类。这个滤过性还使我们能够说，取层的茎这一函子是正合的；其理由与习题单 2 的问题 4 类似。[^8]

如果 $\varphi:\mathcal F\to\mathcal G$ 是预层的一个态射，则对每个 $x\in X$，都有一个良定义的诱导映射

$$
\varphi_x:\mathcal F_x\longrightarrow\mathcal G_x，
$$

定义为 $(U,s)\mapsto(U,\varphi_U(s))$。这个映射的良定义性来自预层态射的自然性。

**定义 5.4**：给定 $s\in\mathcal F(U)$ 与 $x\in U\subseteq X$，称 $s$ 在 $x$ 处的芽为

$$
s_x=(U,s)\in\mathcal F_x。
$$

如果 $\mathcal B$ 是 $X$ 的拓扑基，则茎可以改写为

$$
\mathcal F_x\cong\mathop{\operatorname{colim}}_{U\ni x,\,U\in\mathcal B}\mathcal F(U)，
$$

这是因为所有包含 $x$ 的 $U\in\mathcal B$ 在所有包含 $x$ 的开集组成的集合中是共终的。当我们考察环的谱的结构层时，这一点很有用，因为该结构层在主开子集组成的基上取值非常好。

**命题 5.5**：设 $X$ 是一个带有预层 $\mathcal F$ 与 $\mathcal G$ 的空间，$\varphi,\psi:\mathcal F\to\mathcal G$ 是预层态射。

1. 如果 $\mathcal F$ 是一个层且 $U\subseteq X$ 是开集，则

   $$
   \begin{aligned}
   \rho_U:\mathcal F(U)&\longrightarrow\prod_{x\in U}\mathcal F_x,\\
   s&\longmapsto(s_x)_{x\in U}
   \end{aligned}
   $$

   是单射；
2. 如果 $\mathcal F$ 是一个层，则对所有开集 $U\subseteq X$，$\varphi_U$ 是单射，当且仅当对所有 $x\in X$，$\varphi_x:\mathcal F_x\to\mathcal G_x$ 是单射；也就是说，层的截面由其芽决定；
3. 如果 $\mathcal F$ 与 $\mathcal G$ 都是层，则对所有开集 $U\subseteq X$，$\varphi_U$ 是双射，当且仅当对所有 $x\in X$，$\varphi_x:\mathcal F_x\to\mathcal G_x$ 是双射；
4. 如果 $\mathcal G$ 是一个层，则 $\varphi=\psi$ 当且仅当对所有 $x\in X$ 都有 $\varphi_x=\psi_x$。

*证明*：

1. 需要证明 $\rho_U$ 是单射。取 $s,t\in\mathcal F(U)$，它们是截面，并假设对所有 $x\in U$ 都有 $s_x=t_x$。于是对于每个 $x\in U$，存在一个包含 $x$ 且包含于 $U$ 的开集 $V_x$，使

   $$
   s|_{V_x}=t|_{V_x}，
   $$

   这是由备注 5.3 中茎的等价描述得到的。显然 $U$ 被所有这些 $V_x$ 覆盖，而 $\mathcal F$ 是层这一事实告诉我们，映射

   $$
   \mathcal F(U)\longrightarrow\prod_{x\in U}\mathcal F(V_x)
   $$

   是单射。在这个映射下，$s,t$ 都被送到 $(s|_{V_x})_{x\in U}=(t|_{V_x})_{x\in U}$，所以 $s=t$。

2. 先假设 $x\in X$，则 $\varphi_x$ 是单射，因为取茎是正合的；这来自习题单 2 的问题 4.9 所说明的滤过余极限正合性。[^9]

   反过来，令 $U$ 是 $X$ 的一个开子集，则有交换图表

   ```tikz {embedFontCss=true}
   \begin{tikzcd}
   \mathcal F(U) \arrow[r] \arrow[d,"\varphi_U"'] & \displaystyle\prod_{x\in U}\mathcal F_x \arrow[d,"\prod_x\varphi_x"] \\
   \mathcal G(U) \arrow[r] & \displaystyle\prod_{x\in U}\mathcal G_x
   \end{tikzcd}
   ```

   顶部映射由本命题第 1 部分知是单射，而单射的乘积仍是单射，因此 $\varphi_U$ 是单射。

3. 如果所有 $\varphi_U$ 都是双射，那么显然 $\varphi_x$ 也是双射，因为它只是整族双射的余极限。

   反过来，假设对所有 $x\in X$，$\varphi_x$ 都是双射。由本命题第 2 部分，可以断定对所有开子集 $U\subseteq X$，$\varphi_U$ 都是单射，因此只需证明满射。取 $t\in\mathcal G(U)$ 与 $x\in U$。由假设，存在开集 $V_x\ni x$ 且 $V_x\subseteq U$，以及截面 $s_x\in\mathcal F(V_x)$，使 $\varphi_x((s_x)_x)=t_x$。芽的这个等式会延伸到一个小邻域，因此存在包含 $x$ 且包含于 $V_x$ 的 $W_x$，使得在 $\mathcal G(W_x)$ 中有

   $$
   \varphi(s_x|_{W_x})=t|_{W_x}。
   $$

   现在用 $W_x$ 替换 $V_x$。于是我们有一整族 $s_x\in\mathcal F(V_x)$，希望把它们粘合起来，因此需要检查它们在交集上相同。取 $x,x'\in U$，则

   $$
   \varphi_{V_x\cap V_{x'}}\bigl(s_x|_{V_x\cap V_{x'}}\bigr)
   =t|_{V_x\cap V_{x'}}
   =\varphi_{V_x\cap V_{x'}}\bigl(s_{x'}|_{V_x\cap V_{x'}}\bigr)。
   $$

   由于这些 $\varphi_{V_x\cap V_{x'}}$ 是单射，因此

   $$
   s_x|_{V_x\cap V_{x'}}=s_{x'}|_{V_x\cap V_{x'}}。
   $$

   应用 $\mathcal F$ 的层性质，可以把它们粘合为 $s\in\mathcal F(U)$。于是 $s|_{V_x}=s_x$；由 $\varphi$ 的自然性，有 $\varphi(s)|_{V_x}=t|_{V_x}$。由于 $\mathcal G$ 是层，这说明 $\varphi(s)=t$，所以 $\varphi_U$ 是满射，事实上是双射。

4. 若 $\varphi=\psi$，则显然 $\varphi_x=\psi_x$。反过来，取所有 $x\in X$ 都有 $\varphi_x=\psi_x$，则对开集 $U\subseteq X$ 有交换图表

   ```tikz {embedFontCss=true}
   \begin{tikzcd}
   \mathcal F(U) \arrow[r] \arrow[d,shift left=0.7ex,"\varphi_U"] \arrow[d,shift right=0.7ex,"\psi_U"'] & \displaystyle\prod_{x\in U}\mathcal F_x \arrow[d,"\prod_x\varphi_x=\prod_x\psi_x"] \\
   \mathcal G(U) \arrow[r] & \displaystyle\prod_{x\in U}\mathcal G_x
   \end{tikzcd}
   ```

   底部映射由第 1 部分知是单射，这说明对所有开子集 $U$ 都有 $\varphi_U=\psi_U$。

还要向读者提出另一个警告：茎映射的满射性是一件大事。我们可以用同调代数来描述满射性等价条件的失败，而层上同调正是从这里产生的。下学期的大部分时间我们都会讨论层上同调。

**定义 5.6**：设 $X$ 是一个拓扑空间，$\mathcal F$ 与 $\mathcal G$ 是层，$\varphi:\mathcal F\to\mathcal G$ 是层态射。

1. 如果对所有 $x\in X$，$\varphi_x:\mathcal F_x\to\mathcal G_x$ 是单射（分别为双射），则称 $\varphi$ 是单射（分别为双射）。根据命题 5.5，这等价于对所有开子集 $U\subseteq X$，$\varphi_U$ 都是单射（分别为双射）；
2. 如果对所有 $x\in X$，$\varphi_x$ 都是满射，则称 $\varphi$ 是满射。这不等价于对所有 $U\subseteq X$，$\varphi_U$ 都是满射（见习题单 3 的问题 4(ii) 与脚注 10）。

可以通过一个称为“层化”的过程从预层构造出层。现在我们已经有了定义这一构造所需的正确语言。

**命题 5.7**：设 $X$ 是一个拓扑空间，$\mathcal F$ 是 $X$ 上的预层，则存在一个层 $\widetilde{\mathcal F}$ 以及一个预层态射

$$
\iota_{\mathcal F}:\mathcal F\longrightarrow\widetilde{\mathcal F}，
$$

使得对于每个预层态射 $\varphi:\mathcal F\to\mathcal G$（其中 $\mathcal G$ 是一个层），都存在唯一的层态射 $\widetilde\varphi:\widetilde{\mathcal F}\to\mathcal G$，使

$$
\varphi=\widetilde\varphi\circ\iota_{\mathcal F}。
$$

此外还有：

1. $\iota_{\mathcal F}$ 在茎上诱导双射；
2. 二元组 $(\widetilde{\mathcal F},\iota_{\mathcal F})$ 在唯一同构意义下唯一；
3. 二元组 $(\widetilde{\mathcal F},\iota_{\mathcal F})$ 关于预层变量 $\mathcal F$ 及预层态射是自然的；
4. 赋值 $\mathcal F\mapsto\widetilde{\mathcal F}$、$\varphi\mapsto\widetilde\varphi$ 是一个函子，它是从层范畴到预层范畴的包含函子的左伴随。

*证明*：对开集 $U\subseteq X$，定义

$$
\widetilde{\mathcal F}(U)=\left\{(s_x)_{x\in U}\in\prod_{x\in U}\mathcal F_x\mathrel{\Big|}\forall x\in U，\exists V\in\operatorname{Ouv}(U)，\exists t\in\mathcal F(V)，x\in V，\forall y\in V:s_y=t_y\right\}。
$$

启发式地说，这个定义就是由一族芽组成的集合，并要求它们在某个小邻域中不会变化太大。

定义 $\iota_{\mathcal F}$，把截面 $s\in\mathcal F(U)$ 送到它的芽

$$
(s_x)_{x\in U}\in\widetilde{\mathcal F}(U)。
$$

这个映射就是我们在命题 5.5 中称为 $\rho_U$ 的映射。直接检查可知 $\widetilde{\mathcal F}$ 是一个层。第 1 个层条件是显然的；因此取开集 $U\subseteq X$ 及其开覆盖 $U_i$，令 $s_i=(s_x^i)_{x\in U_i}$ 在交集上彼此相同。于是可以定义 $s=(s_x^i)_{x\in U}$，其中对 $x$ 选取一个满足 $x\in U_i$ 的 $i$。同样容易检查，$\iota_{\mathcal F}$ 是预层的态射，并且在茎上诱导双射。

现在证明 $(\widetilde{\mathcal F},\iota_{\mathcal F})$ 具有所需的泛性质。令 $\varphi:\mathcal F\to\mathcal G$ 是一个预层态射，其中 $\mathcal G$ 是层，则得到如下交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
\mathcal F \arrow[r,"\iota_{\mathcal F}"] \arrow[d,"\varphi"'] & \widetilde{\mathcal F} \arrow[d,"\widetilde\varphi"] \\
\mathcal G \arrow[r,"\iota_{\mathcal G}"'] & \widetilde{\mathcal G}
\end{tikzcd}
```

如果 $\mathcal G$ 是层，则 $\iota_{\mathcal G}$ 是双射。这来自以下观察：对每个预层 $\mathcal F$，$\iota_{\mathcal F}$ 在每个茎上诱导双射；再使用 $\mathcal G$ 是层这一事实与命题 5.5 的第 3 部分即可。

我们把 $\widetilde\varphi$ 定义为

$$
\widetilde\varphi=\iota_{\mathcal G}^{-1}\circ\prod_x\varphi_x。
$$

由于已经证明层的、在茎上相同的态射彼此相等，$\widetilde\varphi$ 是唯一的。第 2、3、4 部分是纯粹形式上的范畴论。由于我们已经利用某个泛性质定义了层化函子，因此得到了这些额外性质。

注意，第 4 部分说明层化作为左伴随函子与所有余极限交换。现在快速提一下环的谱，否则我们简直就像是在上一门拓扑课。

**命题 5.8**：设 $A$ 是一个环，$X=\operatorname{Spec}A$，$x\in X$，则

$$
\mathcal O_{X,x}\cong A_{\mathfrak p_x}。
$$

*证明*：考虑 $X$ 的主开子集基

$$
\mathcal B=\{D(f)\subseteq X\mid f\in A\}。
$$

于是可以把点 $x\in X$ 处结构层的茎的定义重写为

$$
\mathcal O_X|_x=\mathop{\operatorname{colim}}_{x\in U,\,U=D(f)}\mathcal O_X(U)=\mathop{\operatorname{colim}}_{x\in U\in\mathcal B}A[f^{-1}]=:B。
$$

上述余极限取自结构映射

$$
\frac{a}{f^n}\longmapsto\frac{a}{f^n}=\left(\frac{af^n}{f^{2n}}\right)。
$$

或许 $B\cong A_{\mathfrak p_x}$ 已经显而易见，但也可以显式证明。

若 $x\in D(f)$，等价地，$f\notin\mathfrak p_x$，则有一个映射

$$
A[f^{-1}]\longrightarrow A_{\mathfrak p_x}，\qquad \frac{a}{f^n}\longmapsto\frac{a}{f^n}，
$$

当然，这里对两个不同环中的不同等价类使用了相同记号。这些映射与上面定义 $B$ 的直接极限中的结构映射相容，因此得到映射

$$
\alpha:B\longrightarrow A_{\mathfrak p_x}。
$$

此外有一个映射 $\beta:A\to B$，定义为 $a\mapsto a/1$。如果 $f\notin\mathfrak p_x$，则 $x\in D(f)$，并且 $\beta(f)=f/1$ 在 $A[f^{-1}]$ 中成立，特别地 $\beta(f)\in B^\times$。于是得到映射

$$
\beta:A_{\mathfrak p_x}\longrightarrow B，\qquad \frac{a}{f^n}\longmapsto\frac{a}{f^n}。
$$

显然 $\beta$ 与 $\alpha$ 互为逆映射，因此

$$
B\cong A_{\mathfrak p_x}。
$$

[^8]: 证明 $A$-模的滤过余极限是正合的。

[^9]: 设 $I$ 是一个滤过偏序集。证明，对由 $I$ 索引的一族短正合列，其余极限仍然构成短正合列。

[^10]: 人们或许希望用“满射”一词重复这个论证，而到目前为止答案是肯定的。然而，如果把“单射”换成“满射”，这个命题的逆命题是假的。这是习题单 3 的问题 4(ii)：对全纯函数 $f:U\to\mathbb C$，令 $f'$ 为其导数。证明 $f\mapsto f'$ 定义了层 $D:\mathcal O_X\to\mathcal O_X$ 的一个满射（其中 $X$ 是 $\mathbb C$ 的一个开子集，$\mathcal O_X$ 把开集 $U\subseteq X$ 送到所有全纯函数 $f:U\to\mathbb C$ 组成的集合）。举出一个开子集 $X\subseteq\mathbb C$，使得 $D$ 在整体截面上不是满射。
